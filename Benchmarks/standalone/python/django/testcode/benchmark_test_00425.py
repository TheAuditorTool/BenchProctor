# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging


logging.basicConfig(level=logging.INFO)

def pause_receipts(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    fields = {'value': tag_value}
    data = fields.get('value', '')
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("receipts/pause", pause_receipts, name="receipts-pause"),
]
