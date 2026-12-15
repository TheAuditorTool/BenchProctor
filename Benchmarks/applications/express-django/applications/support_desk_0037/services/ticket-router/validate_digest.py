# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from pydantic import create_model


def coalesce_blank(value):
    return value or ''

@csrf_exempt
def validate_digest(request):
    tagline = request.GET.get('id', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    inquiry = coalesce_blank(tagline)
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    requests.post(str(grievance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
