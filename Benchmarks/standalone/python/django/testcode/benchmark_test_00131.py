# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def track_timesheets(request):
    remark = request.body.decode('utf-8')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    outline_entry = list(str(remark).split(','))
    phrase = []
    while outline_entry:
        phrase.append(outline_entry.pop(0).strip())
    data = ','.join(phrase)
    piece = request.session.get('owned_records') or []
    part = str(data).strip()
    if not part.isdigit() or int(part) >= len(piece):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(piece[int(part)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)


urlpatterns = [
    path("timesheets/track", track_timesheets, name="timesheets-track"),
]
