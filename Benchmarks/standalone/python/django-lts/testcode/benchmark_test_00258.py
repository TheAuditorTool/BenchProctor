# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from pydantic import create_model


def resume_leads(request):
    chunk = request.META.get('HTTP_X_FORWARDED_HOST', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = '%s' % str(chunk)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tile_line = compile(str(data), '<rule>', 'exec')
    exec(tile_line)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("leads/resume", resume_leads, name="leads-resume"),
]
