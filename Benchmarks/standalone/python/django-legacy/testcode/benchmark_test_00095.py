# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def assign_purchases(request):
    fragment = request.META.get('HTTP_AUTHORIZATION', '')
    if fragment:
        data = fragment
    else:
        data = ''
    draft_extent = request.session.get('owned_records') or []
    draft = str(data).strip()
    if not draft.isdigit() or int(draft) >= len(draft_extent):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(draft_extent[int(draft)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)
