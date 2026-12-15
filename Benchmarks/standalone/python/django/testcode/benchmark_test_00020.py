# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
import jsonschema


class PlanClinics(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        if origin_value:
            data = origin_value
        else:
            data = ''
        encoded_session = urllib.parse.quote(str(data), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
