# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def transfer_projects(request):
    column = request.META.get('HTTP_ORIGIN', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    row_extent = str(column).split(',')
    data = ' '.join(row_extent)
    requested = request.GET.get('parent', '')
    if requested:
        slot = request.session.get('owned_records') or []
        content = str(requested).strip()
        if not content.isdigit() or int(content) >= len(slot):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(slot[int(content)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
