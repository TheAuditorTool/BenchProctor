# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def reopen_patients(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    form = FormData(payload=referer_value)
    data = form.payload
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
