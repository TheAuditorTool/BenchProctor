# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def estimate_itineraries(request):
    requested = request.GET.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['scope'] = requested
    sheet = request.body.decode('utf-8')
    def extend_lot(draft_column):
        return draft_column.strip()
    data = extend_lot(sheet)
    item = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(item) if item else None}, status=200)
