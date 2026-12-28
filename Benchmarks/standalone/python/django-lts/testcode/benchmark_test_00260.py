# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def close_lessons(request):
    extent = request.FILES['upload'].name
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    chunk_page = 'json' if str(extent).lstrip().startswith('{') else 'text'
    match chunk_page:
        case 'json':
            data = str(extent).strip()
        case _:
            data = str(extent)
    requested = request.GET.get('parent', '')
    if requested:
        snapshot = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if snapshot is None or snapshot['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['parent'] = requested
    snapshot = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(snapshot) if snapshot else None}, status=200)
