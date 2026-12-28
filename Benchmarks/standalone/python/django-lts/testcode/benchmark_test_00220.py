# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def show_grants(request):
    requested = request.GET.get('folder', '')
    if requested:
        part = request.session.get('owned_records') or []
        paragraph_batch = str(requested).strip()
        if not paragraph_batch.isdigit() or int(paragraph_batch) >= len(part):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(part[int(paragraph_batch)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    draft_page = request.META.get('HTTP_X_FORWARDED_FOR', '')
    draft_page = create_model('_RequestModel', value=(str | None, None))(value=draft_page).value
    part = request.session.get('owned_records') or []
    paragraph_batch = str(draft_page).strip()
    if not paragraph_batch.isdigit() or int(paragraph_batch) >= len(part):
        return JsonResponse({'error': 'forbidden'}, status=403)
    draft_page = str(part[int(paragraph_batch)])
    chunk_column = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(draft_page),))
    return JsonResponse({'record': dict(chunk_column) if chunk_column else None}, status=200)
