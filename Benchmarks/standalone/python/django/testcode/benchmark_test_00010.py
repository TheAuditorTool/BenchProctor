# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re


logging.basicConfig(level=logging.INFO)

def pin_pickups(request):
    subject = request.body.decode('utf-8')
    paragraph_unit = str(subject).split(',')
    data = ' '.join(paragraph_unit)
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "zoom": requested})
