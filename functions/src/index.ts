

import * as handlers from './handlers';
import * as admin from 'firebase-admin';
import { buildCfName, cfOnRequest } from '@cn/cloud-function-core'; 


if (admin.apps.length == 0) {
	const app=admin.initializeApp();
	const firestore = app.firestore();
	firestore.settings({ ignoreUndefinedProperties: true });
	
}
exports[buildCfName('saveConsumer')] = cfOnRequest (handlers.saveConsumer);
exports [buildCfName('retrieveConsumer')] = cfOnRequest (handlers.retrieveConsumer);


