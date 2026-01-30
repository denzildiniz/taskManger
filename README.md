# TickTock - Modern Timesheet Management

## Default Login

For testing purposes, you can use the following credentials:

- **Email**: `john@doe.com`
- **Password**: `123456`

## Vercel Url

- [URL](https://task-manger-sandy.vercel.app/timesheets)

## Loom URL

- [URL](https://www.loom.com/share/14907329a7a14fafb9cfb31211bc8313)

## Time spent less then 48 hrs,

Welcome to **TickTock**, a streamlined and professional timesheet application designed to make tracking work hours and tasks effortless. Built with modern web technologies, it offers a secure and responsive experience for managing your weekly productivity.

## 🚀 Key Features

- **Secure Authentication**: Robust login system powered by NextAuth.js to keep your data safe.
- **Weekly Overview**: visuals your work week at a glance with summary statistics.
- **Task Management**: Easily add, edit, and delete daily tasks with a user-friendly interface.
- **Responsive Design**: Fully optimized for desktop and mobile devices.
- **Route Protection**: built-in middleware ensures only authorized users can access sensitive data.

## 🛠️ Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Data Fetching**: [Axios](https://axios-http.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🏁 Getting Started

Follow these simple steps to get the project running on your local machine.

### Prerequisites

Ensure you have **Node.js** (v18 or higher) installed.

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/denzildiniz/taskManger.git
    cd timesheet-app
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Run the development server**

    ```bash
    npm run dev
    ```

4.  **Open your browser**
    Navigate to [http://localhost:3000](http://localhost:3000) to view the app.

## 📂 Project Structure

```
src/
├── app/              # App Router pages and API routes
├── components/       # Reusable UI components
├── hooks/            # Custom React hooks (useFetch, etc.)
├── lib/              # Utility functions and configurations
├── types/            # TypeScript type definitions
└── middleware.ts     # Route protection logic
```
