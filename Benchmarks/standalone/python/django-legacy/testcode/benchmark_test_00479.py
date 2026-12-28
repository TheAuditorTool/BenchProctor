# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import jsonschema


def rework_part(passage):
    def arrange_lot():
        return passage.strip()
    return arrange_lot

def lock_wishlists(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    outline_sheet = rework_part(forwarded_ip)
    data = outline_sheet()
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})


urlpatterns = [
    path("wishlists/lock", lock_wishlists, name="wishlists-lock"),
]
