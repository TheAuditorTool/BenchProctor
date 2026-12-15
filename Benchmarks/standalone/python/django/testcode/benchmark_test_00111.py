# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def show_discounts(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data = str(upload_text).replace('\x00', '')
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JsonResponse({'error': 'forbidden'}, status=403)
    processed = str(owned_records[int(position)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(processed),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)


urlpatterns = [
    path("discounts/show", show_discounts, name="discounts-show"),
]
