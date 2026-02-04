import { expect } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// расширяем vitest expect кастомными matchers
expect.extend(matchers);
// очистка DOM после каждого теста
afterEach(() => {
  cleanup();
});


