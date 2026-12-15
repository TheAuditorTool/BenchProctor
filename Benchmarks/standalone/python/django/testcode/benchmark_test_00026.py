# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def restore_partners(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    reader = make_reader(ua_value)
    data = reader()
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    return resp


urlpatterns = [
    path("partners/restore", restore_partners, name="partners-restore"),
]
