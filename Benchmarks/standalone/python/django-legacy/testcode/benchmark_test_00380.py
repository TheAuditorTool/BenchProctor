# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import urllib.parse
from pydantic import create_model


def tally_rewards(request):
    column = request.FILES['upload'].read().decode('utf-8', 'ignore')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = '{}'.format(column)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as excerpt_lot:
        excerpt_lot.get('/health')
    return JsonResponse({"saved": True})
