# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
from django.http import HttpResponse
import os


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def format_header(request):
    excerpt = os.environ.get('PLATFORM_INPUT_0003', '')
    form = FormData(payload=excerpt)
    persona = form.payload
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    handshake = '/var/app/data/' + persona
    with open(handshake, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
