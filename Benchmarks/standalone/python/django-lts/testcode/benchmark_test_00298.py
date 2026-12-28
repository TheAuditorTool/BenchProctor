# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
from pydantic import Field, ValidationError, create_model


logging.basicConfig(level=logging.INFO)

def settle_partners(request):
    requested = request.GET.get('limit', '20')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(requested))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    summary = request.body.decode('utf-8')
    data = str(summary).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "limit": requested})
