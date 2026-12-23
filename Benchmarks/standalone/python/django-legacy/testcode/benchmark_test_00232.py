# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def extend_menus(request):
    content = request.POST.get('multipart_field', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = ' '.join(str(content).split())
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    for item in ids:
        excerpt_item = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
        if excerpt_item is None or excerpt_item['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
