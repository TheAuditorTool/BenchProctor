# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def list_packages(request):
    upload_name = request.FILES['upload'].name
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return JsonResponse({"saved": True})
