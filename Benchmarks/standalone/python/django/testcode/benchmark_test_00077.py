# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def plan_payments(request):
    row = request.META.get('HTTP_X_FORWARDED_FOR', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    parts = []
    for sheet_line in str(row).split(','):
        parts.append(sheet_line.strip())
    data = ','.join(parts)
    requested = request.GET.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['visibility'] = requested
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    entry = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': entry.rowcount}, status=200)
