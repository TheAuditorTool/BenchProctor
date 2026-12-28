# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db
import contextvars


catalog_field: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def cancel_reviews(request):
    phrase = request.body.decode('utf-8')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    catalog_field.set(phrase)
    data = catalog_field.get()
    requested = request.GET.get('folder', '')
    if requested:
        entry_line = request.session.get('owned_records') or []
        topic = str(requested).strip()
        if not topic.isdigit() or int(topic) >= len(entry_line):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(entry_line[int(topic)])
        request.session['folder'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
