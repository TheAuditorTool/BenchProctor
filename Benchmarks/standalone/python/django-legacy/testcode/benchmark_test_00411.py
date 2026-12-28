# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def detail_venues(request):
    requested = request.GET.get('folder', '')
    if requested:
        draft = request.session.get('owned_records') or []
        note_group = str(requested).strip()
        if not note_group.isdigit() or int(note_group) >= len(draft):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(draft[int(note_group)])
        request.session['folder'] = requested
    tile = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    section = {'value': '', 'mode': 'plain'} | {'value': tile}
    data = section['value']
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)
