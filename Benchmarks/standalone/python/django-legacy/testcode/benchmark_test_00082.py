# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
import jsonschema


class CloseShifts(View):
    def post(self, request):
        piece = request.GET.get('id', '')
        _request_doc = {'value': piece}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        piece = _request_doc['value']
        data = '{}'.format(piece)
        encoded_session = urllib.parse.quote(str(data), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
