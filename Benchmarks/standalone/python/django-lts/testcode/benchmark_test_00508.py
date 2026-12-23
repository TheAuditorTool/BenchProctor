# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
import jsonschema
import contextvars


layout_card: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def cancel_courses(request):
    remark = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    layout_card.set(remark)
    data = layout_card.get()
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp


urlpatterns = [
    path("courses/cancel", cancel_courses, name="courses-cancel"),
]
