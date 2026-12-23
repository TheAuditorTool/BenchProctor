# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from marshmallow import Schema, fields
from app_runtime import db


def lock_vouchers(request):
    draft = request.body.decode('utf-8')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    cell_line = list(str(draft).split(','))
    field = []
    while cell_line:
        field.append(cell_line.pop(0).strip())
    data = ','.join(field)
    requested = request.GET.get('next_step', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(sentence) <= 32 for sentence in requested):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('next_step=' + str(requested),))
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
