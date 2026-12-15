# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class UnlockPrescriptions(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        reader = make_reader(field_value)
        data = reader()
        encoded_session = urllib.parse.quote(str(data), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
