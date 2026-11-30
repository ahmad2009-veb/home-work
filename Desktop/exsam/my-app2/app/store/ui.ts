import { create } from "zustand";

type UIState = {
  modal: string | null;
  issueId: string | null;
  openModal: (name: string) => void;
  closeModal: () => void;
  openIssue: (id: string | null) => void;
};

export const useUI = create<UIState>((set) => ({
  modal: null,
  issueId: null,
  openModal: (modal) => set({ modal }),
  closeModal: () => set({ modal: null }),
  openIssue: (issueId) => set({ issueId }),
}));