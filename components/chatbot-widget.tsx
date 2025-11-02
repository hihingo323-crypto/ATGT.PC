"use client"

import { useState } from "react"
import { X, Minimize2, Maximize2 } from "lucide-react"

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 h-14 w-14 rounded-full bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 flex items-center justify-center z-40"
          aria-label="Open chatbot"
        >
          <span className="text-2xl">💬</span>
        </button>
      )}

      {/* Chatbot Modal */}
      {isOpen && (
        <div className="fixed bottom-8 right-8 z-50 w-full max-w-md">
          {/* Window Header */}
          <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-t-lg px-4 py-3 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-xl">🤖</span>
              <h3 className="font-semibold">Trợ Lý An Toàn Giao Thông</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 hover:bg-white/20 rounded transition"
                aria-label="Minimize"
              >
                {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded transition"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Chatbot Container */}
          {!isMinimized && (
            <div className="bg-white rounded-b-lg shadow-lg overflow-hidden">
              <iframe
                src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/16/23/20251016231658-Q58K5EZW.json"
                title="An Toàn Giao Thông Bot"
                className="w-full"
                style={{ height: "500px", border: "none" }}
                allow="microphone; camera; encrypted-media"
              />
            </div>
          )}
        </div>
      )}
    </>
  )
}
