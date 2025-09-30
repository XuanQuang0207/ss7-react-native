import Bai8 from '@/components/ex/Bai8';
import { ThemeProvider } from '@/components/ex/ThemeContext';
import React from 'react';

export default function index() {
  return (
    <ThemeProvider>
      <Bai8></Bai8>
    </ThemeProvider>
  )
}