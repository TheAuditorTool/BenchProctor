# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import json


logging.basicConfig(level=logging.INFO)

def reschedule_promotions(request):
    topic = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = '{}'.format(topic)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
