# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import jsonschema


def combine_sheet(portion):
    def adapt_piece():
        return portion.strip()
    return adapt_piece

def rate_units(request):
    requested = request.GET.get('view', 'default')
    block_strip = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': block_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block_strip = _request_doc['value']
    caption = combine_sheet(block_strip)
    data = caption()
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    return resp
