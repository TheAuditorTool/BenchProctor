# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from pydantic import create_model
import contextvars


assortment_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def list_seasons(request):
    row = request.META.get('HTTP_X_FORWARDED_HOST', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    assortment_panel.set(row)
    data = assortment_panel.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    eval(str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("seasons/list", list_seasons, name="seasons-list"),
]
