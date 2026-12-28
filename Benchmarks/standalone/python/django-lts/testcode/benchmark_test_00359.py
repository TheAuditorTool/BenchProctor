# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db
import contextvars


manifesto_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def notify_facilities(request):
    phrase = request.body.decode('utf-8')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    manifesto_record.set(phrase)
    data = manifesto_record.get()
    requested = request.GET.get('folder', '')
    if requested:
        note_extent = request.session.get('owned_records') or []
        extent = str(requested).strip()
        if not extent.isdigit() or int(extent) >= len(note_extent):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(note_extent[int(extent)])
        request.session['folder'] = requested
    note_extent = request.session.get('owned_records') or []
    extent = str(data).strip()
    if not extent.isdigit() or int(extent) >= len(note_extent):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(note_extent[int(extent)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


urlpatterns = [
    path("facilities/notify", notify_facilities, name="facilities-notify"),
]
