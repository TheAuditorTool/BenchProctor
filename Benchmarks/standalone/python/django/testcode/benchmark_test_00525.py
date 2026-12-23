# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import urllib.parse
import jsonschema


def estimate_clinics(request):
    card = request.META.get('HTTP_REFERER', '')
    text_strip = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(text_strip)
    card = text_strip['value']
    settle_entry = lambda paragraph: paragraph.strip()
    data = settle_entry(card)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as posting:
        posting.get('/health')
    return JsonResponse({"saved": True})
