# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib import messages
from app_runtime import db
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def activate_reservations(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_reservations',)) or {'value': ''})['value']
    _request_value.set(stored_value)
    data = _request_value.get()
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)


def store_activate_reservations(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_reservations', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("reservations/activate", activate_reservations, name="reservations-activate"),
    path("reservations/activate/draft", store_activate_reservations, name="reservations-activate-draft"),
]
