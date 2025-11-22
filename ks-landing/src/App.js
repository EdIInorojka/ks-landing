import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";
import PrivacyPolicyModal from "./PrivacyPolicyModal";

const Marquee = () => (
  <div className="marquee-container">
    <div className="marquee-track">
      {[...Array(20)].map((_, i) => (
        <span key={i} className="marquee-item">ГражданскаяСлужба.рф &nbsp;/&nbsp; </span>
      ))}
    </div>
  </div>
);

// Backend API URL (relative path due to proxy)
const API_URL = '/api';

const FAQ_DATA = [
  {
    question: "Что такое служба по контракту?",
    answer: "Служба в Вооруженных силах Российской Федерации по контракту — это ваш осознанный выбор и возможность стать профессиональным военным. Вы будете получать достойную оплату за свою службу, а также пользоваться всеми привилегиями и льготами, предусмотренными для контрактников, их семьи, родителей и детей"
  },
  {
    question: "Кто подходит для заключения контракта с Министерством Обороны РФ?",
    answer: "Стать частью Вооруженных Сил Российской Федерации по контракту может каждый гражданин страны с 18 до 59 лет, признанные годным к службе по состоянию здоровья после медицинского обследования в военкомате"
  },
  {
    question: "Какие документы нужно предоставить для заключения контракта?",
    answer: "Наш Центр оказывает полную поддержку в подготовке документов для подписания контракта. Для оформления вам нужно предоставить: Паспорт гражданина РФ (если утерян мы поможем с восстановлением) Военный билет (если утерян мы поможем с восстановлением)"
  },
  {
    question: "Какие социальные гарантии получает тот, кто подписывает контракт с Министерством Обороны РФ?",
    answer: "Военная служба по контракту предоставляет возможность приобрести жилье за счет Минобороны России посредством накопительно-ипотечной системы спустя 3 года службы. Также контрактники получают служебное жилье или им компенсируют за наем жилья, страхование жизни и здоровья осуществляется за счет федерального бюджета. Граждане, заключившие контракт на военную службу, могут выйти на военную пенсию по истечении 20 лет службы. Имеют возможность уходить в оплачиваемый отпуск не менее одного раза каждые полгода. Участники СВО имеют дополнительные льготы и гарантии, такие как статус ветерана боевых действий, который предполагает ряд отдельных льгот, например, отсрочку платежей по кредитам"
  },
  {
    question: "Как зачисляют выплаты тем, кто проходит контрактную службу?",
    answer: "По приезду вы оформляете карту одного из банков на своё имя. Все средства будут поступать на вашу карту ежемесячно"
  },
  {
    question: "Я не служил, могу ли я подписать контракт?",
    answer: "Да, если гражданин не служил в армии по каким-либо причинам, он также может обратиться в наш Центр и мы поможем с подготовкой документов на подписание контракта с Министерством Обороны РФ"
  },
  {
    question: "Какие ограничения есть при подписании контракта?",
    answer: "Оставьте заявку на сайте после чего мы сможем ответить на все ваши вопросы"
  }
];



// Icons
const DocFileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
);

const DocPassportIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><path d="M12 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"></path><path d="M12 14v4"></path><path d="M8 18h8"></path></svg>
);

const DocBadgeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.78 4.78 4 4 0 0 1-6.74 0 4 4 0 0 1-4.78-4.78 4 4 0 0 1 0-6.74z"></path></svg>
);

const DocCardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" ry="2"></rect><line x1="3" y1="10" x2="21" y2="10"></line><line x1="7" y1="15" x2="7.01" y2="15"></line><line x1="11" y1="15" x2="13" y2="15"></line></svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
);

const MapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="#c5a059" stroke="#0f2b1d" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);

const ChatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0f2b1d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);

const ManagerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);

const RELATIONS_DATA = [
  {
    title: "Прямое назначение",
    text: "Конкретная воинская часть напрямую направляет в военкомат документ («отношения») с указанием вашей кандидатуры и места службы.",
    icon: <DocFileIcon />
  },
  {
    title: "Обход случайностей",
    text: "Эта схема полностью исключает ситуацию, когда человек подписывает общий контракт и может быть направлен в любую часть, включая штурмовые подразделения.",
    icon: <ShieldIcon />
  },
  {
    title: "100% тыловая служба",
    text: "Вы заранее знаете, что ваша задача — охрана и оборона значимых объектов на спокойных территориях (например, в Крыму или Брянской области). Никаких боевых действий.",
    icon: <MapIcon />
  }
];

const VACANCIES_DATA = [
  {
    title: "ТЫЛОВЫЕ ВОЙСКА ОБЕСПЕЧЕНИЯ",
    count: "150 ВАКАНСИЙ",
    desc: "Принимаются водители категорий С или СЕ"
  },
  {
    title: "МОТОСТРЕЛКОВЫЕ ВОЙСКА",
    count: "1300 ВАКАНСИЙ",
    desc: "Принимаются все желающие без опыта и специальности"
  },
  {
    title: "ТАНКОВЫЕ ВОЙСКА",
    count: "150 ВАКАНСИЙ",
    desc: "Необходимы права категории С или Е, автомеханики"
  },
  {
    title: "РАКЕТНЫЕ ВОЙСКА И АРТИЛЛЕРИЯ",
    count: "200 ВАКАНСИЙ",
    desc: "Геодезисты или строители с инженерной специальностью"
  },
  {
    title: "МОРСКАЯ ПЕХОТА",
    count: "50 ВАКАНСИЙ",
    desc: "Требуется отличная физическая подготовка"
  },
  {
    title: "ОПЕРАТОР БПЛА",
    count: "100 ВАКАНСИЙ",
    desc: "Навыки управления дронами, технический склад ума"
  }
];

const DOCUMENTS_DATA = [
  { title: "Паспорт", icon: <DocPassportIcon /> },
  { title: "ИНН", icon: <DocFileIcon /> },
  { title: "СНИЛС", icon: <DocCardIcon /> },
  { title: "Военный билет (При наличии)", icon: <DocBadgeIcon /> },
  { title: "Водительские права (при наличии)", icon: <DocCardIcon /> }
];

// Benefits Icons
const HouseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);
const FamilyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);
const MoneyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
);
const MedicalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
);

const BENEFITS_DATA = [
  {
    title: "Жилищные льготы",
    text: "Бесплатный земельный участок, право на льготное жильё, компенсация коммунальных услуг.",
    icon: <HouseIcon />
  },
  {
    title: "Поддержка семьи",
    text: "Приоритет в детсадах и ВУЗах, бесплатное питание, компенсации на отдых и лечение.",
    icon: <FamilyIcon />
  },
  {
    title: "Финансовая помощь",
    text: "Кредитные каникулы, освобождение от налогов, высокие страховые выплаты.",
    icon: <MoneyIcon />
  },
  {
    title: "Медицина и реабилитация",
    text: "Бесплатное лечение, обследование и реабилитация в лучших военных госпиталях.",
    icon: <MedicalIcon />
  }
];

const CountdownTimer = () => {
  const getTargetDate = () => {
    const stored = localStorage.getItem('countdownTarget');
    if (stored) return new Date(stored);
    const newTarget = new Date();
    newTarget.setDate(newTarget.getDate() + 30);
    localStorage.setItem('countdownTarget', newTarget.toISOString());
    return newTarget;
  };
  const targetDate = getTargetDate();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const deadline = targetDate;

    const interval = setInterval(() => {
      const now = new Date();
      const difference = deadline - now;

      if (difference <= 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="timer-wrapper">
      <div className="timer-container">
        <div className="timer-title">До завершения набора новой группы осталось:</div>
        <div className="timer-grid">
          <div className="timer-item">
            <span className="timer-value">{String(timeLeft.days).padStart(2, '0')}</span>
            <span className="timer-label">Дней</span>
          </div>
          <div className="timer-item">
            <span className="timer-value">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="timer-label">Часов</span>
          </div>
          <div className="timer-item">
            <span className="timer-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="timer-label">Минут</span>
          </div>
          <div className="timer-item">
            <span className="timer-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="timer-label">Секунд</span>
          </div>
        </div>
      </div>
      <a href="#contact" className="btn-calculate">Рассчитать условия</a>
    </div>
  );
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('chat_messages');
    return saved ? JSON.parse(saved) : [
      { text: "Здравствуйте! Я могу помочь вам с вопросами о службе по контракту. Напишите мне.", sender: "bot" }
    ];
  });
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState(() => {
    return localStorage.getItem('chat_session_id') || Math.random().toString(36).substr(2, 9);
  });
  const [managerName, setManagerName] = useState("");
  const messagesEndRef = useRef(null);
  const lastUpdateIdRef = useRef(0);

  useEffect(() => {
    if (!localStorage.getItem('chat_session_id')) {
      localStorage.setItem('chat_session_id', sessionId);
    }
    setManagerName(Math.random() > 0.5 ? "Наталья" : "Вероника");
  }, []);

  useEffect(() => {
    localStorage.setItem('chat_messages', JSON.stringify(messages));
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    try {
      await fetch(`${API_URL}/chat/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: userMsg.text,
          sessionId: sessionId
        }),
      });
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  // Polling for new messages and time updates
  // Polling for new messages and time updates
  useEffect(() => {
    if (!sessionId) return;

    const interval = setInterval(async () => {
      try {
        const response = await fetch(`${API_URL}/chat/updates?sessionId=${sessionId}`);
        const data = await response.json();

        if (data.updates && data.updates.length > 0) {
          const newMessages = data.updates.map(msg => ({
            text: msg.text,
            sender: "bot",
            id: msg.id
          }));

          setMessages(prev => {
            const existingIds = new Set(prev.map(m => m.id));
            const uniqueNew = newMessages.filter(m => !existingIds.has(m.id));
            if (uniqueNew.length > 0) {
              return [...prev, ...uniqueNew];
            }
            return prev;
          });
        }

        // Check for time update from backend
        if (data.time) {
          const timePart = data.time;
          const event = new CustomEvent('timeUpdate', { detail: timePart });
          window.dispatchEvent(event);
        }

      } catch (error) {
        console.error("Polling error:", error);
      }
    }, 2000); // Poll faster (2s)

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="chat-widget-container">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-window"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
          >
            <div className="chat-header">
              <div className="chat-avatar-container">
                <ManagerIcon />
              </div>
              <div className="chat-header-info">
                <h4>Менеджер {managerName}</h4>
                <p>Онлайн</p>
              </div>
            </div>
            <div className="chat-messages">
              {messages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.sender}`}>
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            <div className="chat-input-area">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Введите сообщение..."
              />
              <button onClick={sendMessage}>➤</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="chat-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <span style={{ color: '#0f2b1d', fontSize: '24px', fontWeight: 'bold' }}>✕</span> : <ChatIcon />}
      </motion.button>
    </div>
  );
};

const FAQItem = ({ item, isOpen, onClick }) => {
  return (
    <div className="faq-item">
      <div className="faq-question" onClick={onClick}>
        {item.question}
        <span style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}>
          ▼
        </span>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <div className="faq-answer">{item.answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", region: "", message: "", callTime: "14:00" });
  const [timeRange, setTimeRange] = useState(14); // Default 14:00

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.startsWith('7') || value.startsWith('8')) value = value.slice(1);
    value = value.slice(0, 10);

    let formatted = '';
    if (value.length > 0) {
      formatted = '+7 (';
      formatted += value.slice(0, 3);
      if (value.length >= 4) {
        formatted += ') ' + value.slice(3, 6);
      }
      if (value.length >= 7) {
        formatted += '-' + value.slice(6, 8);
      }
      if (value.length >= 9) {
        formatted += '-' + value.slice(8, 10);
      }
    }
    setForm({ ...form, phone: formatted });
  };
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [activeSection, setActiveSection] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false); // Added for header scroll
  const [timerSeconds, setTimerSeconds] = useState(0); // State for countdown timer

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50); // Set scrolled state based on scroll position
      const sections = ["relations", "vacancies", "documents", "benefits", "faq", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Listen for time updates from backend (via custom event)
  useEffect(() => {
    const handleTimeUpdate = (e) => {
      const timeStr = e.detail; // "D:H:M:S"
      if (timeStr) {
        const parts = timeStr.split(':').map(Number);
        if (parts.length === 4 && parts.every(p => !isNaN(p))) {
          const [d, h, m, s] = parts;
          const totalSeconds = (d * 24 * 3600) + (h * 3600) + (m * 60) + s;
          setTimerSeconds(totalSeconds);
          console.log("Timer updated to seconds:", totalSeconds);
        }
      }
    };

    window.addEventListener('timeUpdate', handleTimeUpdate);
    return () => window.removeEventListener('timeUpdate', handleTimeUpdate);
  }, []);

  useEffect(() => {
    if (sent) {
      const t = setTimeout(() => setSent(false), 10000);
      return () => clearTimeout(t);
    }
  }, [sent]);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Введите имя";
    if (!form.phone.trim()) e.phone = "Введите телефон";
    if (form.phone && !/^\+?[0-9\s\-()]{6,20}$/.test(form.phone)) e.phone = "Неверный формат телефона";
    return e;
  }



  useEffect(() => {
    const handleScroll = () => {
      const sections = ["relations", "vacancies", "documents", "benefits", "faq"];
      let current = "";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;
    setSending(true);

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        setSent(true);
        setForm({ name: "", phone: "", region: "", callTime: "14:00 - 15:00", message: "" });
        setTimeout(() => setSent(false), 5000);
      } else {
        alert("Ошибка отправки. Попробуйте позже.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Ошибка сети.");
    } finally {
      setSending(false);
    }
  }


  return (
    <div className="app">
      <header className="header">
        <div className="header-container">
          <div className="logo-section">
            <div>
              <h1>ГражданскаяСлужба.рф</h1>
              <p>Сведения о выплатах, льготах и требованиях</p>
            </div>
          </div>
          <nav className="nav">
            <a href="#relations" className={activeSection === "relations" ? "active" : ""}>Отношения</a>
            <a href="#vacancies" className={activeSection === "vacancies" ? "active" : ""}>Вакансии</a>
            <a href="#documents" className={activeSection === "documents" ? "active" : ""}>Документы</a>
            <a href="#benefits" className={activeSection === "benefits" ? "active" : ""}>Льготы</a>
            <a href="#faq" className={activeSection === "faq" ? "active" : ""}>FAQ</a>
            <a href="#contact" className="btn-apply">Рассчитать условия</a>
          </nav>
        </div>
      </header>


      <main className="main">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-container">
            <div className="hero-content">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="hero-title"
              >
                СЛУЖБА ПО КОНТРАКТУ
                <br />
                В ВООРУЖЕННЫХ СИЛАХ РФ
                <br />
                ОТ <span className="highlight">МОСКОВСКОЙ ОБЛАСТИ</span>
              </motion.h1>

              <motion.div
                className="salary-blocks"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <div className="salary-item">
                  <span className="salary-amount">от 210 000 ₽</span>
                  <span className="salary-period">в месяц</span>
                </div>
                <div className="salary-item">
                  <span className="salary-amount">от 5 750 000 ₽</span>
                  <span className="salary-period">в год</span>
                </div>
                <div className="salary-item">
                  <span className="salary-amount">от 2 300 000 ₽</span>
                  <span className="salary-period">подъемные</span>
                </div>
              </motion.div>

              <motion.p
                className="hero-subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Мы можем удаленно подобрать род войск и должность, которая будет предложена вам в военкомате.
              </motion.p>

              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}>
                <a href="#contact" className="hero-btn">Рассчитать условия</a>
              </motion.div>
            </div>
            <motion.div
              className="hero-image"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img src="/assets/hero_soldier_new.jpg" alt="Soldier" className="hero-soldier" />
            </motion.div>
          </div>
          <CountdownTimer />
        </section>

        {/* Relations Section */}
        <Marquee />
        <section id="relations" className="relations">
          <div className="relations-container-inner">

            <div className="relations-content">
              <h3>"Отношения" для кандидатов</h3>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="relations-subtitle">
                  Это не просто слово, а важный официальный документ, который заключает трёхстороннее соглашение между вами, воинской частью и военкоматом.
                </p>
                <div className="relations-grid">
                  {RELATIONS_DATA.map((item, index) => (
                    <div className="relation-card" key={index}>
                      <div className="doc-icon" style={{ margin: '0 auto 1rem auto' }}>{item.icon}</div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vacancies Section */}
        <section id="vacancies" className="vacancies">
          <h3>Вакансии</h3>
          <div className="vacancies-list">
            {VACANCIES_DATA.map((vacancy, index) => (
              <motion.div
                className="vacancy-card"
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="vacancy-info">
                  <h4>{vacancy.title}</h4>
                  <div className="vacancy-count">{vacancy.count}</div>
                  <p>{vacancy.desc}</p>
                </div>
                {/* Icon removed as requested */}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Documents Section */}
        <section id="documents" className="documents">
          <h3>Необходимые документы</h3>

          <div className="documents-grid">
            {DOCUMENTS_DATA.map((doc, index) => (
              <motion.div
                className="document-card"
                key={index}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="doc-icon">{doc.icon}</div>
                <p>{doc.title}</p>
              </motion.div>
            ))}
          </div>
        </section>


        {/* Benefits */}
        <section id="benefits" className="benefits">
          <h3>Льготы и социальные гарантии</h3>
          <div className="benefits-grid">
            {BENEFITS_DATA.map((benefit, index) => (
              <motion.div
                className="benefit-card"
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="benefit-icon">{benefit.icon}</div>
                <h4>{benefit.title}</h4>
                <p>{benefit.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="faq">
          <h3>Часто задаваемые вопросы</h3>
          <div className="faq-list">
            {FAQ_DATA.map((item, index) => (
              <FAQItem
                key={index}
                item={item}
                isOpen={openFaqIndex === index}
                onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
              />
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="contact">
          <motion.div initial={{ y: 10, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h3>Оставьте заявку — мы свяжемся</h3>
            <form onSubmit={handleSubmit}>
              <label>ФИО</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Иванов Иван Иванович" />
              {errors.name && <div className="error">{errors.name}</div>}

              <label>Телефон</label>
              <input value={form.phone} onChange={handlePhoneChange} placeholder="+7 (999) 000-00-00" maxLength="18" style={{ color: '#1f2937' }} />
              {errors.phone && <div className="error">{errors.phone}</div>}

              <label>Регион</label>
              <input value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} placeholder="Московская область" />

              <label>Время для звонка (по МСК): <span style={{ color: '#c5a059' }}>{timeRange}:00 - {timeRange + 1}:00</span></label>
              <input
                type="range"
                min="9"
                max="21"
                step="1"
                value={timeRange}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setTimeRange(val);
                  setForm({ ...form, callTime: `${val}:00 - ${val + 1}:00` });
                }}
              />
              <div className="time-display"></div>

              <label>Комментарий</label>
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Ваш вопрос или уточнение..."></textarea>

              <div className="form-buttons">
                <button type="submit" disabled={sending}>{sending ? "Отправка..." : "Рассчитать условия"}</button>
              </div>

              <p className="consent-text">
                Нажимая на кнопку, вы даете согласие на <button type="button" className="inline-privacy-link" onClick={() => setIsPrivacyOpen(true)}>обработку персональных данных</button>.
              </p>

              {sent && <div className="success">✅ Ожидайте обратной связи!</div>}
            </form>
          </motion.div>
        </section>
      </main>

      <ChatWidget />
      <footer className="footer">
        <div className="footer-container">
          <p>&copy; 2024 ГражданскаяСлужба.рф. Все права защищены.</p>
          <p className="disclaimer">Не является публичной офертой</p>
        </div>
        <button className="privacy-link" onClick={() => setIsPrivacyOpen(true)}>Политика обработки персональных данных</button>
      </footer>
      <PrivacyPolicyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </div >
  );
}
