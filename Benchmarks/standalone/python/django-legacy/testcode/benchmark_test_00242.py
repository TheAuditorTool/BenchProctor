# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import json


logging.basicConfig(level=logging.INFO)

def reserve_jobs(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    logging.info('User action: ' + str(nested_value))
    return JsonResponse({"saved": True})
