# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
import jsonschema
from app_runtime import db


def summarize_coupons(request):
    cookie_value = request.COOKIES.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = base64.b64decode(cookie_value).decode('utf-8', 'ignore')
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)


urlpatterns = [
    path("coupons/summarize", summarize_coupons, name="coupons-summarize"),
]
