# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def validate_profile(request):
    note = request.COOKIES.get('session_token', '')
    dossier = bytes.fromhex(note).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", dossier):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(dossier))
    return JsonResponse({"saved": True})
