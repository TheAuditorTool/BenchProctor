# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import FileResponse
import base64
from pydantic import create_model
from app_runtime import db


def update_carts(request):
    requested = request.GET.get('parent', '')
    if requested:
        part = request.session.get('owned_records') or []
        column_row = str(requested).strip()
        if not column_row.isdigit() or int(column_row) >= len(part):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(part[int(column_row)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('parent=' + str(requested),))
    memo = request.body.decode('utf-8')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = base64.b64decode(memo).decode('utf-8', 'ignore')
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')


urlpatterns = [
    path("carts/update", update_carts, name="carts-update"),
]
