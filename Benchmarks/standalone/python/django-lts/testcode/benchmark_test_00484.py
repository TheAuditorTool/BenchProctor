# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from marshmallow import Schema, fields
from app_runtime import db


def rate_accounts(request):
    sentence = request.body.decode('utf-8')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    chunk_strip = list(str(sentence).split(','))
    draft = []
    while chunk_strip:
        draft.append(chunk_strip.pop(0).strip())
    data = ','.join(draft)
    requested = request.GET.get('next_step', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(column) <= 32 for column in requested):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('next_step=' + str(requested),))
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(column) <= 32 for column in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
