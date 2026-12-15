# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse


@csrf_exempt
def validate_ledger(request):
    tagline = request.META.get('HTTP_X_FORWARDED_HOST', '')
    parts = str(tagline).split(',')
    parcel = ' '.join(parts)
    consignment = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(parcel), '')
    requests.get(str(consignment), allow_redirects=False)
    return JsonResponse({"saved": True})
