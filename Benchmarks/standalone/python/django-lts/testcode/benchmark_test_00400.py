# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def merge_units(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    form = FormData(payload=forwarded_host)
    data = form.payload
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    processed = target
    return HttpResponse(status=302, headers={'Location': str(processed)})
