# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def assign_milestones(request):
    xml_value = request.body.decode('utf-8')
    data = str(xml_value).replace('\x00', '')
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    for item in ids:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
