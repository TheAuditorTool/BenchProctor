# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def prune_window(request):
    citation = request.COOKIES.get('session_token', '')
    snippet = ' '.join(str(citation).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", snippet):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = snippet
    os.system('echo ' + str(caption))
    return JsonResponse({"saved": True})
