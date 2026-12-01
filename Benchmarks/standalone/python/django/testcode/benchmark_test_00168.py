# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from dataclasses import dataclass
from pathlib import Path


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00168(request):
    raw_body = request.body.decode('utf-8')
    form = FormData(payload=raw_body)
    data = form.payload
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    Path(checked_path).write_text('data')
    return JsonResponse({"saved": True})
