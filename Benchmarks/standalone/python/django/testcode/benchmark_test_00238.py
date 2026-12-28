# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import jsonschema


def detail_wishlists(request):
    requested = request.GET.get('locale', 'en_US')
    slot = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    data = [part_batch for part_batch in [slot, None] if part_batch is not None][0]
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp


urlpatterns = [
    path("wishlists/detail", detail_wishlists, name="wishlists-detail"),
]
