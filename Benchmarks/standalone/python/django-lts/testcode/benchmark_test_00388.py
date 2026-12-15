# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pydantic import create_model
from pathlib import Path


def summarize_benefits(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    def normalize(value):
        return value.strip()
    data = normalize(host_value)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    Path(checked_path).write_text('data')
    return JsonResponse({"saved": True})
