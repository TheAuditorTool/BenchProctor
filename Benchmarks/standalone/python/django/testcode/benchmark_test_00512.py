# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def plan_forecasts(request):
    entry = request.META.get('HTTP_ORIGIN', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = '{}'.format(entry)
    requested = request.GET.get('duplicate_of', '')
    if requested:
        detail_lot = request.session.get('owned_records') or []
        row = str(requested).strip()
        if not row.isdigit() or int(row) >= len(detail_lot):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(detail_lot[int(row)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    paragraph = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': paragraph.rowcount}, status=200)
