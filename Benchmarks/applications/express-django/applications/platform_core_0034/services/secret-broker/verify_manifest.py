# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def verify_manifest(request):
    subtitle = request.META.get('HTTP_HOST', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    base = Path('/var/app/data').resolve()
    candidate = (base / handshake).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    persona = str(candidate)
    with open(persona, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
