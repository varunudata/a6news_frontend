/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Copy, Mail, MoreHorizontal, Share2, X } from "lucide-react";

async function copyTextToClipboard(text) {
  if (!text) return false;
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    if (typeof document === "undefined") return false;
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function getShareUrls({ title, url }) {
  const shareTitle = title || "A6News Infra";
  const safeUrl = url || "";
  const encodedUrl = encodeURIComponent(safeUrl);
  const encodedTitle = encodeURIComponent(shareTitle);
  const encodedCombo = encodeURIComponent(`${shareTitle}\n\n${safeUrl}`);

  return {
    whatsapp: `https://api.whatsapp.com/send?text=${encodedCombo}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodeURIComponent(`${shareTitle}\n\n${safeUrl}`)}`,
  };
}

function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.9 11.9 0 0 0 5.85 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.52-8.42ZM12.07 21.84h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.68.97.98-3.59-.24-.37a9.87 9.87 0 0 1-1.51-5.29c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.86-9.93 9.86Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.08 24 18.09 24 12.07Z" />
    </svg>
  );
}

function XIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}

function TelegramIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M11.94 0A12 12 0 1 0 24 12 12 12 0 0 0 11.94 0Zm5.58 8.22-1.92 9.03c-.14.64-.52.8-1.06.5l-2.92-2.15-1.41 1.36c-.16.16-.29.29-.59.29l.21-2.98 5.42-4.9c.24-.21-.05-.33-.36-.12L7.59 13.47l-2.88-.9c-.63-.2-.64-.63.13-.93l11.25-4.34c.52-.19.98.13.81.92h.62Z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07Zm0-2.16C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.88 5.88 0 0 0 1.38 2.13 5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
    </svg>
  );
}

export function usePostShare({ title, subtitle }) {
  const [shareOpen, setShareOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);
    }
    if (typeof navigator !== "undefined") {
      setCanNativeShare(typeof navigator.share === "function");
    }
  }, [title]);

  const getCurrentUrl = useCallback(() => {
    return typeof window !== "undefined" ? window.location.href : shareUrl;
  }, [shareUrl]);

  const triggerNativeShare = useCallback(async () => {
    const url = getCurrentUrl();
    const shareTitle = title || "A6News Infra";
    const shareText = subtitle?.trim()
      ? `${shareTitle}\n${subtitle.trim()}`
      : shareTitle;

    try {
      await navigator.share({
        title: shareTitle,
        text: shareText,
        url,
      });
    } catch (err) {
      if (err?.name === "AbortError") {
        return;
      }
      setShareUrl(url);
      setShareOpen(true);
    }
  }, [getCurrentUrl, title, subtitle]);

  const handleShareClick = useCallback(() => {
    const url = getCurrentUrl();
    setShareUrl(url);

    const isMobile =
      typeof navigator !== "undefined" &&
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

    if (isMobile && canNativeShare) {
      triggerNativeShare();
    } else {
      setShareOpen(true);
    }
  }, [getCurrentUrl, canNativeShare, triggerNativeShare]);

  return {
    shareOpen,
    setShareOpen,
    shareUrl,
    canNativeShare,
    triggerNativeShare,
    handleShareClick,
  };
}

export function PostShareButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 hover:border-[#E50000] rounded-lg text-xs font-bold text-gray-700 hover:text-[#E50000] transition-colors cursor-pointer"
    >
      <Share2 className="w-3.5 h-3.5" />
      <span>షేర్ చేయండి</span>
    </button>
  );
}

export function PostShareBar({ title, url, onOpenMore }) {
  const [copied, setCopied] = useState(false);

  const openShareLink = (platform) => {
    const activeUrl =
      url || (typeof window !== "undefined" ? window.location.href : "");
    const urls = getShareUrls({ title, url: activeUrl });
    const targetUrl = urls[platform];
    if (targetUrl && typeof window !== "undefined") {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopy = async () => {
    const activeUrl =
      url || (typeof window !== "undefined" ? window.location.href : "");
    const ok = await copyTextToClipboard(activeUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="mt-10 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gray-800">
        <Share2 className="w-4 h-4 text-[#E50000]" />
        ఈ కథనాన్ని షేర్ చేయండి:
      </span>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => openShareLink("whatsapp")}
          aria-label="WhatsApp లో షేర్ చేయండి"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-white hover:opacity-90 transition-opacity cursor-pointer"
        >
          <WhatsAppIcon className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => openShareLink("facebook")}
          aria-label="Facebook లో షేర్ చేయండి"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#1877F2] text-white hover:opacity-90 transition-opacity cursor-pointer"
        >
          <FacebookIcon className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => openShareLink("twitter")}
          aria-label="X (Twitter) లో షేర్ చేయండి"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#111827] text-white hover:opacity-90 transition-opacity cursor-pointer"
        >
          <XIcon className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => openShareLink("telegram")}
          aria-label="Telegram లో షేర్ చేయండి"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#229ED9] text-white hover:opacity-90 transition-opacity cursor-pointer"
        >
          <TelegramIcon className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="లింక్ కాపీ చేయండి"
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-gray-200 hover:border-[#E50000] text-xs font-bold text-gray-700 hover:text-[#E50000] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-600" />
              <span className="text-green-700">కాపీ అయింది</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>లింక్ కాపీ</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenMore}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[#E50000] hover:bg-red-700 text-white text-xs font-bold transition-colors cursor-pointer"
        >
          <MoreHorizontal className="w-3.5 h-3.5" />
          <span>మరిన్ని యాప్స్</span>
        </button>
      </div>
    </div>
  );
}

export function ShareModal({
  open,
  onClose,
  title,
  thumbnail,
  url,
  canNativeShare,
  onNativeShare,
}) {
  const [copied, setCopied] = useState(false);
  const [instagramHint, setInstagramHint] = useState(false);

  useEffect(() => {
    if (!open) {
      setCopied(false);
      setInstagramHint(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const activeUrl =
    url || (typeof window !== "undefined" ? window.location.href : "");
  const shareUrls = getShareUrls({ title, url: activeUrl });

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(activeUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleInstagram = async () => {
    const isMobile =
      typeof navigator !== "undefined" &&
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

    if (isMobile && canNativeShare) {
      onClose();
      onNativeShare();
      return;
    }

    const ok = await copyTextToClipboard(activeUrl);
    if (ok) {
      setCopied(true);
    }
    setInstagramHint(true);
    if (typeof window !== "undefined") {
      window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
    >
      <div
        className="w-full max-w-md bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-[#E50000]" />
            <h2
              id="share-modal-title"
              className="text-base font-extrabold text-gray-900"
            >
              ఈ వార్తను షేర్ చేయండి
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-[#E50000] hover:text-white text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          {/* Article title & thumbnail preview */}
          {(title || thumbnail) && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 flex items-center gap-3">
              {thumbnail && (
                <img
                  src={thumbnail}
                  alt={title || "Post thumbnail"}
                  className="w-16 h-12 rounded-md object-cover shrink-0 border border-gray-200 bg-neutral-100"
                />
              )}
              {title && (
                <p className="text-xs font-bold text-gray-800 line-clamp-2 leading-relaxed">
                  {title}
                </p>
              )}
            </div>
          )}

          {/* Share options grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            <a
              href={shareUrls.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-gray-100 hover:border-[#25D366] hover:bg-green-50/50 transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center">
                <WhatsAppIcon />
              </span>
              <span className="text-xs font-semibold text-gray-700">
                WhatsApp
              </span>
            </a>

            <a
              href={shareUrls.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-gray-100 hover:border-[#1877F2] hover:bg-blue-50/50 transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center">
                <FacebookIcon />
              </span>
              <span className="text-xs font-semibold text-gray-700">
                Facebook
              </span>
            </a>

            <a
              href={shareUrls.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-gray-100 hover:border-gray-900 hover:bg-gray-50 transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-[#111827] text-white flex items-center justify-center">
                <XIcon />
              </span>
              <span className="text-xs font-semibold text-gray-700">
                X / Twitter
              </span>
            </a>

            <a
              href={shareUrls.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-gray-100 hover:border-[#229ED9] hover:bg-sky-50/50 transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-[#229ED9] text-white flex items-center justify-center">
                <TelegramIcon />
              </span>
              <span className="text-xs font-semibold text-gray-700">
                Telegram
              </span>
            </a>

            <button
              type="button"
              onClick={handleInstagram}
              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-gray-100 hover:border-[#E1306C] hover:bg-pink-50/50 transition-colors cursor-pointer"
            >
              <span className="w-11 h-11 rounded-full bg-[#E1306C] text-white flex items-center justify-center">
                <InstagramIcon />
              </span>
              <span className="text-xs font-semibold text-gray-700">
                Instagram
              </span>
            </button>

            <a
              href={shareUrls.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-gray-100 hover:border-[#0A66C2] hover:bg-blue-50/50 transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-[#0A66C2] text-white flex items-center justify-center">
                <LinkedInIcon />
              </span>
              <span className="text-xs font-semibold text-gray-700">
                LinkedIn
              </span>
            </a>

            <a
              href={shareUrls.email}
              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-gray-100 hover:border-gray-500 hover:bg-gray-50 transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-gray-700 text-white flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </span>
              <span className="text-xs font-semibold text-gray-700">Email</span>
            </a>

            {canNativeShare && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNativeShare();
                }}
                className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-gray-100 hover:border-[#E50000] hover:bg-red-50/50 transition-colors cursor-pointer"
              >
                <span className="w-11 h-11 rounded-full bg-[#E50000] text-white flex items-center justify-center">
                  <MoreHorizontal className="w-5 h-5" />
                </span>
                <span className="text-xs font-semibold text-gray-700 text-center leading-tight">
                  మరిన్ని యాప్స్
                </span>
              </button>
            )}
          </div>

          {/* Instagram hint on desktop */}
          {instagramHint && (
            <div className="bg-pink-50 border border-pink-200 rounded-lg px-3.5 py-2.5 text-xs font-medium text-pink-900">
              లింక్ కాపీ అయింది! Instagram DM లేదా Story లో పేస్ట్ చేసి షేర్ చేయండి.
            </div>
          )}

          {/* Copy link bar */}
          <div className="pt-3 border-t border-gray-200">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
              పోస్ట్ లింక్
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={activeUrl}
                onFocus={(e) => e.target.select()}
                className="flex-1 min-w-0 px-3 py-2 text-xs text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E50000]"
              />
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                  copied
                    ? "bg-green-600 text-white"
                    : "bg-[#E50000] hover:bg-red-700 text-white"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>కాపీ అయింది</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>లింక్ కాపీ</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
