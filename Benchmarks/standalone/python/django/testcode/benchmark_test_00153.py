# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.core.cache import cache
import re
from pydantic import create_model


def submit_warranties(request):
    extent = (request.POST.getlist('tags') or [''])[0]
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = '%s' % str(extent)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("warranties/submit", submit_warranties, name="warranties-submit"),
]
