# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from app_runtime import db


def lock_deposits(request):
    record = request.GET.get('id', '')
    try:
        data = json.loads(record).get('value', record)
    except (json.JSONDecodeError, AttributeError):
        data = record
    requested = request.GET.get('parent', '')
    if requested:
        passage_entry = request.session.get('owned_records') or []
        section = str(requested).strip()
        if not section.isdigit() or int(section) >= len(passage_entry):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(passage_entry[int(section)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


urlpatterns = [
    path("deposits/lock", lock_deposits, name="deposits-lock"),
]
