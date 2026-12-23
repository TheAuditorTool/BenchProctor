# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from pydantic import create_model


@csrf_exempt
def summarize_snapshot(request):
    tagline = request.GET.get('id', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    strip_value = lambda v: v.strip()
    bulletin = strip_value(tagline)
    bulletin = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    requests.post(str(bulletin), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
