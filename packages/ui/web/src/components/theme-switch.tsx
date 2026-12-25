'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@heroui/react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Moon01Icon, Sun01Icon } from '@hugeicons/core-free-icons';

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme === 'dark';

  return (
    <Button
      isIconOnly
      size="sm"
      variant="outline"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onPress={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <HugeiconsIcon
        icon={isDark ? Sun01Icon : Moon01Icon}
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </Button>
  );
}
