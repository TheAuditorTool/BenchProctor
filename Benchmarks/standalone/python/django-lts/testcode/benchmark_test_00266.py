# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from app_runtime import db


def pin_menus(request):
    page_piece = request.META.get('HTTP_AUTHORIZATION', '')
    cell = io.StringIO()
    cell.write(str(page_piece))
    data = cell.getvalue()
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    for item in ids:
        section = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
        if section is None or section['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
