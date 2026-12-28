# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
import jsonschema


def present_stack(caption):
    def reshape_piece():
        return caption.strip()
    return reshape_piece

class ShowRentals(View):
    def post(self, request):
        requested = request.GET.get('view', 'default')
        strip_item = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': strip_item}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        strip_item = _request_doc['value']
        portion = present_stack(strip_item)
        data = portion()
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = JsonResponse({'status': 'ok'})
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
        resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
        return resp
