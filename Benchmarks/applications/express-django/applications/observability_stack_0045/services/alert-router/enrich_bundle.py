# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import os
import re


@csrf_exempt
def enrich_bundle(request):
    heading = request.COOKIES.get('session_token', '')
    cohort = base64.b64decode(heading).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(cohort)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(cohort))
    return JsonResponse({"saved": True})
