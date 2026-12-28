# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def resume_inspections(request):
    requested = request.GET.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['scope'] = requested
    clause = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = [item for item in [clause, None] if item is not None][0]
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
