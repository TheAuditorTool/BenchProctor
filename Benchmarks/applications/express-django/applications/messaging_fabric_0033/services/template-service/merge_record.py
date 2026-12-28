# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from pydantic import create_model


def ensure_str(value):
    return str(value)

@csrf_exempt
def merge_record(request):
    headline = request.GET.get('id', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    bulletin = ensure_str(headline)
    bulletin = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    requests.get(str(bulletin), allow_redirects=False)
    return JsonResponse({"saved": True})
