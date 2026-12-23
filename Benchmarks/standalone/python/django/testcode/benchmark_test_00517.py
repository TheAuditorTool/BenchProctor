# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def activate_donations(request):
    piece = (request.POST.getlist('tags') or [''])[0]
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    block_entry = list(str(piece).split(','))
    remark = []
    while block_entry:
        remark.append(block_entry.pop(0).strip())
    data = ','.join(remark)
    requested = request.GET.get('folder', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['folder'] = requested
    part = [posting.strip() for posting in str(data).split(',') if posting.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(posting,) for posting in part])
    return JsonResponse({'deleted': len(part)}, status=200)
