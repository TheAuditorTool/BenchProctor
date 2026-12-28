# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import json
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def assign_prescriptions(request):
    entry = request.POST.get('field', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    try:
        data = json.loads(entry).get('value', entry)
    except (json.JSONDecodeError, AttributeError):
        data = entry
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
