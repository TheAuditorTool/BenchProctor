# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from pathlib import Path
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def archive_warranties(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    form = FormData(payload=ua_value)
    data = form.payload
    base = Path('/var/app/data').resolve()
    candidate = (base / data).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = str(candidate)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("warranties/archive", archive_warranties, name="warranties-archive"),
]
