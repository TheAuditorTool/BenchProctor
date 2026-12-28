# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def close_forecasts(request):
    section = request.body.decode('utf-8')
    data = '%s' % (section,)
    section_part = request.session.get('owned_records') or []
    strip_item = str(data).strip()
    if not strip_item.isdigit() or int(strip_item) >= len(section_part):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(section_part[int(strip_item)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
