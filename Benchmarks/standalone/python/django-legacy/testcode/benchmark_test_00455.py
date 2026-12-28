# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def publish_pledges(request):
    draft = request.body.decode('utf-8')
    data = str(draft).replace('\x00', '')
    requested = request.GET.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['parent'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
