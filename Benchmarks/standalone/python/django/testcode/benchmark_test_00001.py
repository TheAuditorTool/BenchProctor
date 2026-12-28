# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def activate_articles(request):
    row = request.META.get('HTTP_X_FORWARDED_FOR', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    parts = []
    for element_panel in str(row).split(','):
        parts.append(element_panel.strip())
    data = ','.join(parts)
    requested = request.GET.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['visibility'] = requested
    outline = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': outline.rowcount}, status=200)
