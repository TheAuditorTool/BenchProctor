# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def build_record(request):
    caption = request.META.get('HTTP_USER_AGENT', '')
    remittance = ' '.join(str(caption).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", remittance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dunning = remittance
    os.system('echo ' + str(dunning))
    return JsonResponse({"saved": True})
