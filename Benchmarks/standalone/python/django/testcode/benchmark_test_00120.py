# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def approve_guests(request):
    requested = request.GET.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['scope'] = requested
    excerpt = request.FILES['upload'].read().decode('utf-8', 'ignore')
    parts = []
    for outline_entry in str(excerpt).split(','):
        parts.append(outline_entry.strip())
    data = ','.join(parts)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)


urlpatterns = [
    path("guests/approve", approve_guests, name="guests-approve"),
]
