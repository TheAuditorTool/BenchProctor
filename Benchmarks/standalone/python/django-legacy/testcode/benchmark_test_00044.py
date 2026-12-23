# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import html
from django.http import HttpResponse
import json
import jsonschema
from app_runtime import db


def assign_coupons(request):
    record = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    def arrange_lot(outline_strip):
        return outline_strip.strip()
    data = arrange_lot(record)
    requested = request.GET.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(outline) <= 32 for outline in requested):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('back=' + str(requested),))
    fragment = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(fragment, content_type='text/html')
