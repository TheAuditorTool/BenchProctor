# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re


logging.basicConfig(level=logging.INFO)

def restore_carriers(request):
    row = request.body.decode('utf-8')
    data = re.fullmatch(r'(.*)', str(row), re.DOTALL).group(1)
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "ratio": requested})
