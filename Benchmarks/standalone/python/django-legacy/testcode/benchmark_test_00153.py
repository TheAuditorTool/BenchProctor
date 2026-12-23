# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
import jsonschema


def settle_invoices(request):
    slot = request.GET.get('id', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    data = bytes.fromhex(slot).decode('utf-8', 'ignore')
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


urlpatterns = [
    path("invoices/settle", settle_invoices, name="invoices-settle"),
]
