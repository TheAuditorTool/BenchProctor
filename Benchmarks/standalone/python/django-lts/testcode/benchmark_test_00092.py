# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
from pathlib import Path
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def summarize_prescriptions(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    form = FormData(payload=ua_value)
    data = form.payload
    base = Path('/var/app/data').resolve()
    candidate = (base / data).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = str(candidate)
    stream = io.FileIO(checked_path)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
