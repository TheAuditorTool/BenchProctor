# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
import json
import jsonschema


class ConfirmQuotes(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        try:
            data = json.loads(field_value).get('value', field_value)
        except (json.JSONDecodeError, AttributeError):
            data = field_value
        encoded_session = urllib.parse.quote(str(data), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
