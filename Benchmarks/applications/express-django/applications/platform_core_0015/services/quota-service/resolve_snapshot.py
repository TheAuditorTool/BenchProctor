# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
from pathlib import Path


@csrf_exempt
def resolve_snapshot(request):
    note = request.META.get('HTTP_ORIGIN', '')
    try:
        handshake = json.loads(note).get('value', note)
    except (json.JSONDecodeError, AttributeError):
        handshake = note
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    persona = handshake
    Path('/var/app/data/' + str(persona)).write_text('data')
    return JsonResponse({"saved": True})
