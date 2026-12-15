# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from pydantic import create_model


def summarize_promotions(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    data = str(forwarded_ip).replace('\x00', '')
    settings = json.loads(str(data))
    if settings is not None:
        tier = settings.get('plan', 'basic')
        return JsonResponse({'plan': str(tier)}, status=200)
    else:
        return JsonResponse({'error': 'no settings'}, status=400)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("promotions/summarize", summarize_promotions, name="promotions-summarize"),
]
