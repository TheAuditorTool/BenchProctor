# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import os
import re


@csrf_exempt
def normalize_config(request):
    citation = request.body.decode('utf-8')
    snippet = json.loads(citation).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", snippet):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = snippet
    os.unlink('/var/app/data/' + str(caption))
    return JsonResponse({"saved": True})
