
import { Request, Response } from 'express';

export const saveConsumer = async (req: Request, res: Response) => {


    if (req.method !== 'POST') {
        return res.status(405).send('Method Not Allowed');
    }

    try {

        const consumer = { Id: 5, age: 43 };

        return res.status(200).send(consumer);

    } catch (error) {

        return res.status(500).send(error);
    }
}


export const retrieveConsumer = async (req: Request, res: Response) => {

    if (req.method !== 'GET') {
        return res.status(405).send('Method Not Allowed');
    }

    try {

        const consumer = { Id: 5, age: 43 };

        return res.status(200).send(consumer);

    } catch (error) {

        return res.status(500).send(error);
    }
}