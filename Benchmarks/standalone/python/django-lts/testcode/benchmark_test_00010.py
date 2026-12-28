# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def pin_patients(request):
    snapshot = request.FILES['upload'].name
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    caption_entry = 'json' if str(snapshot).lstrip().startswith('{') else 'text'
    match caption_entry:
        case 'json':
            data = str(snapshot).strip()
        case _:
            data = str(snapshot)
    requested = request.GET.get('parent', '')
    if requested:
        part = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if part is None or part['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['parent'] = requested
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    part = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(part) if part else None}, status=200)
