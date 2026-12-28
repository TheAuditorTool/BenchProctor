# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import jsonschema


def notify_rewards(request):
    requested = request.GET.get('locale', 'en_US')
    sentence = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    data = [row_tile for row_tile in [sentence, None] if row_tile is not None][0]
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


urlpatterns = [
    path("rewards/notify", notify_rewards, name="rewards-notify"),
]
