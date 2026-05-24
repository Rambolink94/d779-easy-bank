export interface Account {
    readonly name: string;
    readonly type: 'internal' | 'external';
    readonly amount: number;
    readonly accountNumber: number;
    readonly transactions: Transaction[];
}

export interface Transaction {
    readonly name: string;
    readonly date: Date;
    readonly amount: number;
}

export const accounts: Account[] = [
    {
        name: 'checking',
        type: 'internal',
        amount: 8_247.87,
        accountNumber: 7098,
        transactions: [
            { name: 'Don Quixote Tacos', date: new Date(2026, 6, 8, 13, 34), amount: 23.87 },
            { name: 'Quick Gas - Gas', date: new Date(2026, 6, 7, 11, 2), amount: 95.63 },
        ],
    },
    {
        name: 'savings',
        type: 'internal',
        amount: 12_395.32,
        accountNumber: 3694,
        transactions: [
            { name: 'Rick\'s Mortgage', date: new Date(2026, 6, 8, 13, 34), amount: 4_037.35 },
            { name: 'City\'s Utils', date: new Date(2026, 6, 7, 11, 2), amount: 337.98 },
        ],
    },
    {
        name: 'high yield savings',
        type: 'external',
        amount: 47_067.87,
        accountNumber: 5936,
        transactions: [],
    },
    {
        name: 'hsa',
        type: 'external',
        amount: 9_900.00,
        accountNumber: 7836,
        transactions: [],
    },
];

export const payees: Account[] = [
    {
        name: 'sashimi financial',
        type: 'external',
        amount: 26_789.00,
        accountNumber: 8904,
        transactions: [],
    },
    {
        name: 'sir gregory\'s windows',
        type: 'external',
        amount: 38_000.00,
        accountNumber: 7127,
        transactions: [],
    },
]