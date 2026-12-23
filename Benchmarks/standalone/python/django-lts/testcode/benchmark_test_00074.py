# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
import jsonschema
import contextvars


assortment_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def hold_ratings(request):
    title = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    assortment_panel.set(title)
    data = assortment_panel.get()
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    return resp


urlpatterns = [
    path("ratings/hold", hold_ratings, name="ratings-hold"),
]
