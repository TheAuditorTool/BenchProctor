# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import json
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def suspend_balances(request):
    sample = request.POST.get('field', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    try:
        data = json.loads(sample).get('value', sample)
    except (json.JSONDecodeError, AttributeError):
        data = sample
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
