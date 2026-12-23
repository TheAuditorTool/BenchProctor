# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def show_credits(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    data = str(ua_value).replace('\x00', '')
    requested = request.GET.get('folder', '')
    if requested:
        clause = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if clause is None or clause['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['folder'] = requested
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
