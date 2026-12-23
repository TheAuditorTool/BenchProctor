# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def publish_customers(request):
    sample = request.META.get('HTTP_ORIGIN', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    entry_part = str(sample).split(',')
    data = ' '.join(entry_part)
    requested = request.GET.get('parent', '')
    if requested:
        content = request.session.get('owned_records') or []
        memo = str(requested).strip()
        if not memo.isdigit() or int(memo) >= len(content):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(content[int(memo)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
