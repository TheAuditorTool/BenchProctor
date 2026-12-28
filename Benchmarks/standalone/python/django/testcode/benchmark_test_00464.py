# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
from pydantic import create_model


def assign_purchases(request):
    note = request.META.get('HTTP_ORIGIN', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    try:
        data = json.loads(note).get('value', note)
    except (json.JSONDecodeError, AttributeError):
        data = note
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
