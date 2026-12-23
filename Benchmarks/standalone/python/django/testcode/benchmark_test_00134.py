# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging


logging.basicConfig(level=logging.INFO)

def summarize_visits(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = '%s' % str(tag_value)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("visits/summarize", summarize_visits, name="visits-summarize"),
]
