# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
from app_runtime import db


def update_clinics(request, path_param):
    path_value = path_param
    remark = io.StringIO()
    remark.write(str(path_value))
    data = remark.getvalue()
    requested = request.GET.get('parent', '')
    if requested:
        item_lot = request.session.get('owned_records') or []
        posting = str(requested).strip()
        if not posting.isdigit() or int(posting) >= len(item_lot):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(item_lot[int(posting)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


urlpatterns = [
    path("clinics/update/<path:path_param>", update_clinics, name="clinics-update"),
]
