import AsyncStorage from '@react-native-async-storage/async-storage';

export type Transaction = {
  id: string;
  title: string;
  value: number;
  category: TransactionCategory;
  createdAt: string;
};

const TRANSACTIONS_KEY = 'transactions';

// Busca uma lista de transacoes do armazenamento local
export const getTransactions = async (): Promise<Transaction[]> => {
  const data = await AsyncStorage.getItem(TRANSACTIONS_KEY);
  return data ? JSON.parse(data) : [];
};

// Adiciona uma nova transacao ao armazenamento
export const addTransaction = async (
  transaction: Omit<Transaction, 'id' | 'createdAt'>,
): Promise<Transaction> => {
  const transactions = await getTransactions();
  // Cria a transacao com um id único gerado com base no momento que é criado
  const newTransaction: Transaction = {
    ...transaction,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify([newTransaction, ...transactions]));
  return newTransaction;
};

export const deleteTransaction = async (id: string): Promise<void> => {
  const transactions = await getTransactions();
  const filtered = transactions.filter((transaction) => transaction.id !== id);
  await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(filtered));
};

export const clearAllTransactions = async (): Promise<void> => {
  await AsyncStorage.removeItem(TRANSACTIONS_KEY);
};

export type TransactionCategory = 'Mercado' | 'Alimentação' | 'Transporte' | 'Saúde';
  const Categorys = {
    "Mercado": ["MERCADO", "SUPERMERCADO", "ATACADAO", "ASSAI", "CARREFOUR", "HORTIFRUTI", "ACOUGUE", "BAR", "ROLDAO"],
    "Alimentação":["IFOOD", "PADARIA", "RESTAURANTE", "BURGER", "PIZZA", "LANCHONETE", "CAFE"],
    "Transporte": ["UBER", "99APP", "POSTO", "SHELL", "IPIRANGA", "ESTACIONAMENTO", "SEM PARAR"],
    "Saúde": ["DROGASIL", "DROGARIA", "FARMACIA", "PAGUE MENOS", "RAIA"]
  }

export const CATEGORY_LIST: TransactionCategory[] = ['Mercado', 'Alimentação', 'Transporte', 'Saúde']