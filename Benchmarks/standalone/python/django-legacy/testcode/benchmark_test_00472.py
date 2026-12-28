# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db


def reconcile_periods(request):
    tile = request.GET.get('id', '')
    try:
        data = json.loads(tile).get('value', tile)
    except (json.JSONDecodeError, AttributeError):
        data = tile
    requested = request.GET.get('parent', '')
    if requested:
        cell_unit = request.session.get('owned_records') or []
        record = str(requested).strip()
        if not record.isdigit() or int(record) >= len(cell_unit):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(cell_unit[int(record)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
