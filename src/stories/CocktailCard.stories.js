import CocktailCard from '../components/CocktailCard.vue';


const mockRecipe = {
    _id: '1',
    name: 'Mojito',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    components: [
        { name: 'White Rum', amount: '50' },
        { name: 'Lime Juice', amount: '30' },
        { name: 'Sugar Syrup', amount: '20' },
        { name: 'Mint Leaves', amount: '10' },
        { name: 'Soda Water', amount: 'Top up' }
    ],
    method: 'Muddle mint and sugar, add rum and lime juice, fill with ice and top with soda.',
    glass: 'Highball',
    decoration: 'Mint sprig'
};

export default {
    title: 'Components/CocktailCard',
    component: CocktailCard,
    tags: ['autodocs'],
    decorators: [],
    argTypes: {
        onDelete: { action: 'delete' },
    },
};

export const Default = {
    args: {
        recipe: mockRecipe,
    },
};

export const NoImage = {
    args: {
        recipe: {
            ...mockRecipe,
            image: null
        },
    },
};

export const MultipleMethods = {
    args: {
        recipe: {
            ...mockRecipe,
            method: ['Shake', 'Strain']
        },
    },
};
