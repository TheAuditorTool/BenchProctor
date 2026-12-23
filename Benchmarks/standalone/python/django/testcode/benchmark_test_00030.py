# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import contextvars


lineup_lot: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def activate_warehouses(request):
    page = request.META.get('HTTP_X_FORWARDED_HOST', '')
    lineup_lot.set(page)
    data = lineup_lot.get()
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
