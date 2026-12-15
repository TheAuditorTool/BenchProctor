# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
import jsonschema


class PlanTenants(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        fields = {'value': tag_value}
        data = fields.get('value', '')
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = JsonResponse({'status': 'ok'})
        resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
        return resp
