# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from pydantic import create_model
from app_runtime import db


def notify_memberships(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    buffer = io.StringIO()
    buffer.write(str(origin_value))
    data = buffer.getvalue()
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JsonResponse({'error': 'forbidden'}, status=403)
    processed = str(owned_records[int(position)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(processed)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
