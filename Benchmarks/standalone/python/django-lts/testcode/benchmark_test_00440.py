# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def create_milestones(request):
    requested = request.GET.get('folder', '')
    if requested:
        part = request.session.get('owned_records') or []
        field_card = str(requested).strip()
        if not field_card.isdigit() or int(field_card) >= len(part):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(part[int(field_card)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    memo = request.META.get('HTTP_X_FORWARDED_FOR', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    phrase = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(memo),))
    return JsonResponse({'record': dict(phrase) if phrase else None}, status=200)
