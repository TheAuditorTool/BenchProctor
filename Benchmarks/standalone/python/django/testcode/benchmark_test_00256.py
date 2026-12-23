# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from app_runtime import db


def duplicate_discounts(request, path_param):
    path_value = path_param
    remark = io.StringIO()
    remark.write(str(path_value))
    data = remark.getvalue()
    requested = request.GET.get('parent', '')
    if requested:
        panel_part = request.session.get('owned_records') or []
        segment = str(requested).strip()
        if not segment.isdigit() or int(segment) >= len(panel_part):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(panel_part[int(segment)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
