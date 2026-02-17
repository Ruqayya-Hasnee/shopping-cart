"use client";

import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import './globals.css';


const queryClient = new QueryClient();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <Navbar />
            <main className="pt-14">{children}</main>
          </QueryClientProvider>
        </Provider>
      </body>
    </html>
  );
}
