# 🎯 StarConnect Chat System - Architecture

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     USER INTERFACE                          │
│                   (http://localhost:3000)                   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP Requests
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   FRONTEND (Next.js)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   /chat      │  │   Header     │  │  Auth Forms  │     │
│  │   page.tsx   │  │  Component   │  │              │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ API Calls
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (NestJS)                          │
│                   (http://localhost:4000)                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Chat Module                             │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │  │
│  │  │ Controller │→ │  Service   │→ │  Schemas   │    │  │
│  │  └────────────┘  └────────────┘  └────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Auth Module                             │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │  │
│  │  │ Controller │→ │  Service   │→ │  JWT       │    │  │
│  │  └────────────┘  └────────────┘  └────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Mongoose ODM
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE (MongoDB)                        │
│                   (Rayen's Cluster)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  ChatRooms   │  │   Messages   │  │    Users     │     │
│  │  Collection  │  │  Collection  │  │  Collection  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Chat Flow Diagram

### Creating a Chat Room:

```
User clicks "Create Room"
         │
         ▼
Frontend: POST /chat/create
         │
         ▼
Backend: ChatController.createChatRoom()
         │
         ▼
Backend: ChatService.createChatRoom()
         │
         ├─→ Generate 6-digit code
         ├─→ Create ChatRoom document
         └─→ Save to MongoDB
         │
         ▼
Backend: Return { code, creatorName, message }
         │
         ▼
Frontend: Display code to user
         │
         ▼
User: Copy and share code
```

### Joining a Chat Room:

```
User enters code "123456"
         │
         ▼
Frontend: POST /chat/join { code: "123456" }
         │
         ▼
Backend: ChatController.joinChatRoom()
         │
         ▼
Backend: ChatService.joinChatRoom()
         │
         ├─→ Find room by code
         ├─→ Add user to participants
         ├─→ Fetch last 50 messages
         └─→ Return room + messages
         │
         ▼
Frontend: Display chat interface
         │
         ▼
User: Start chatting
```

### Sending a Message:

```
User types "Hello!" and clicks Send
         │
         ▼
Frontend: POST /chat/message
         │
         ▼
Backend: ChatController.sendMessage()
         │
         ▼
Backend: ChatService.sendMessage()
         │
         ├─→ Validate room exists
         ├─→ Create Message document
         └─→ Save to MongoDB
         │
         ▼
Backend: Return message object
         │
         ▼
Frontend: Clear input field
         │
         ▼
Frontend: Trigger message refresh
```

### Real-time Updates:

```
Every 2 seconds (while in room):
         │
         ▼
Frontend: GET /chat/messages/:roomCode
         │
         ▼
Backend: ChatController.getMessages()
         │
         ▼
Backend: ChatService.getMessages()
         │
         ├─→ Find messages by roomCode
         ├─→ Sort by createdAt
         └─→ Limit to last 50
         │
         ▼
Backend: Return messages array
         │
         ▼
Frontend: Update UI with new messages
         │
         ▼
Frontend: Auto-scroll to bottom
```

## 📡 API Endpoints Reference

### Chat Endpoints:

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/chat/create` | `{ creatorName, userId }` | `{ code, creatorName, message }` |
| POST | `/chat/join` | `{ code, userName, userId }` | `{ code, messages[] }` |
| POST | `/chat/message` | `{ roomCode, content, userName, userId }` | `Message object` |
| GET | `/chat/messages/:roomCode` | - | `Message[]` |

### Auth Endpoints:

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/auth/register` | `{ firstName, lastName, email, password, ... }` | `{ access_token, user, redirectTo }` |
| POST | `/auth/login` | `{ email, password }` | `{ access_token, user, redirectTo }` |

## 🗄️ Database Schema

### ChatRoom Schema:
```typescript
{
  code: string (unique, 6 digits)
  creatorId: string
  creatorName: string
  participants: string[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
```

### Message Schema:
```typescript
{
  roomCode: string
  userId: string
  userName: string
  content: string
  createdAt: Date
  updatedAt: Date
}
```

### User Schema:
```typescript
{
  firstName: string
  lastName: string
  email: string (unique)
  password: string (hashed)
  gender?: string
  telephone?: string
  schoolEstablishment?: string
  role: 'user' | 'admin'
  createdAt: Date
  updatedAt: Date
}
```

## ✅ System Status

- ✅ **Backend**: Running on port 4000
- ✅ **Frontend**: Running on port 3000/3001
- ✅ **Database**: MongoDB connected
- ✅ **Chat Routes**: All 4 endpoints active
- ✅ **Auth Routes**: Login & Register working
- ✅ **Real-time**: 2-second polling active
- ✅ **Persistence**: All data saved to MongoDB

## 🎊 Everything is Connected and Working!

The chat system is **fully integrated** with:
- Frontend UI ↔ Backend API ↔ MongoDB Database
- All features tested and verified
- Ready for production use!
