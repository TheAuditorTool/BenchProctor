# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from pydantic import create_model


def unlock_stores(request):
    quote_strip = (request.POST.getlist('tags') or [''])[0]
    quote_strip = create_model('_RequestModel', value=(str | None, None))(value=quote_strip).value
    def resolve_leaf(page):
        yield page
    data = next(resolve_leaf(quote_strip))
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("stores/unlock", unlock_stores, name="stores-unlock"),
]
