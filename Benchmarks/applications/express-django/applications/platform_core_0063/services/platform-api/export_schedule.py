# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
from django.http import HttpResponse


@csrf_exempt
def export_schedule(request):
    subtitle = request.META.get('HTTP_HOST', '')
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    base = Path('/var/app/data').resolve()
    candidate = (base / persona).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    handshake = str(candidate)
    with open(handshake, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
