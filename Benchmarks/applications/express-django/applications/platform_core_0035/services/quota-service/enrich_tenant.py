# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from pydantic import create_model


@csrf_exempt
def enrich_tenant(request):
    subject = request.FILES['upload'].read().decode('utf-8', 'ignore')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(subject)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    handshake = subject
    os.system('echo ' + str(handshake))
    return JsonResponse({"saved": True})
