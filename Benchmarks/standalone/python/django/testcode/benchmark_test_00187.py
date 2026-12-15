# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib import messages
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def assign_bookings(request):
    raw_body = request.body.decode('utf-8')
    _request_value.set(raw_body)
    data = _request_value.get()
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    messages.info(request, str(processed))
    return JsonResponse({'queued': True}, status=200)


urlpatterns = [
    path("bookings/assign", assign_bookings, name="bookings-assign"),
]
