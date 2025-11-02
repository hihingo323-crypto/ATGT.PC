"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import SafetyTips from "@/components/safety-tips"
import DrivingTips from "@/components/driving-tips"
import TrafficLaws from "@/components/traffic-laws"
import ChatbotWidget from "@/components/chatbot-widget"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <SafetyTips />
      <DrivingTips />
      <TrafficLaws />
      <Footer />
      <ChatbotWidget />
    </>
  )
}
