type Post = {
    id: number;
    name: string;
};

type User = {
    id: number;
    name: string;
    email: string;
    passoword: number;
    posts?: Post[]; // opcional //
};

const user: User = {
    id: 1,
    name: 'khayo',
    email: 'khayo@email.com',
    passoword: 130209,
    posts: [
        {
            id: 12, 
            name: 'meu post'
        },
        {
            id: 13,
            name: 'segundo post'
        },
    
    ],
};
console.log(user);