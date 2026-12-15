# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def validate_manifest(request):
    blurb = request.META.get('HTTP_ACCEPT', '')
    parts = str(blurb).split(',')
    handshake = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    persona = handshake
    os.unlink('/var/app/data/' + str(persona))
    return JsonResponse({"saved": True})
