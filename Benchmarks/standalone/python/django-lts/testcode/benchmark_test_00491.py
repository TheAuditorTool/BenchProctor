# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging
import json


logging.basicConfig(level=logging.INFO)

def close_lessons(request):
    requested = request.GET.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    memo = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = '%s' % (memo,)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "threshold": requested})


urlpatterns = [
    path("lessons/close", close_lessons, name="lessons-close"),
]
