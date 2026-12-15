# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
from pydantic import create_model


@csrf_exempt
def fetch_bundle(request):
    caption = request.FILES['upload'].read().decode('utf-8', 'ignore')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parts = str(caption).split(',')
    remittance = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dunning = remittance
    subprocess.run(['sh'], input='ls -l -- ' + str(dunning), text=True, capture_output=True)
    return JsonResponse({"saved": True})
