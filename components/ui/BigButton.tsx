'use client';

import React from 'react';

type Props = {
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  loading?: boolean;
};

const VARIANTS = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600',
  secondary: 'bg-white hover:bg-gray-50 text-blue-600 border-blue-600 border-2',
  danger: 'bg-red-500 hover:bg-red-600 text-white border-red-500',
  success: 'bg-green-600 hover:bg-green-700 text-white border-green-600',
  ghost: 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300 border',
};

export function BigButton({ onClick, children, variant = 'primary', disabled, className = '', type = 'button', loading }: Props) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        w-full py-5 px-6 rounded-2xl text-xl font-bold
        flex items-center justify-center gap-3
        transition-all duration-200 shadow-md
        active:scale-95 hover:shadow-lg
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        ${VARIANTS[variant]}
        ${className}
      `}
    >
      {loading ? (
        <>
          <div className="w-6 h-6 border-3 border-current border-t-transparent rounded-full animate-spin" />
          <span>処理中...</span>
        </>
      ) : children}
    </button>
  );
}
