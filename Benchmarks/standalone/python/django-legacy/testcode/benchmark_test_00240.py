# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from urllib.parse import unquote
from pydantic import create_model


def hold_stores(request):
    requested = request.GET.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
    passage = request.GET.get('id', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = unquote(passage)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True, "zoom": requested})


urlpatterns = [
    path("stores/hold", hold_stores, name="stores-hold"),
]
