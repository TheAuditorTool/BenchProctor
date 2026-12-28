# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def pin_venues(request):
    requested = request.GET.get('folder', '')
    if requested:
        draft = request.session.get('owned_records') or []
        panel_leaf = str(requested).strip()
        if not panel_leaf.isdigit() or int(panel_leaf) >= len(draft):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(draft[int(panel_leaf)])
        request.session['folder'] = requested
    tile = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    excerpt_unit = {'value': '', 'mode': 'plain'} | {'value': tile}
    data = excerpt_unit['value']
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return JsonResponse({'record': dict(record) if record else None}, status=200)
