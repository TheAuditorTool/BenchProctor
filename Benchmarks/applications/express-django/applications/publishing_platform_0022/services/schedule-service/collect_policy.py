# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from pydantic import create_model


@csrf_exempt
def collect_policy(request):
    notice = request.META.get('HTTP_HOST', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    addendum = notice if notice else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    byline = destinations.get(str(addendum), 'https://status.pycdn.io/health')
    requests.post(str(byline), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
