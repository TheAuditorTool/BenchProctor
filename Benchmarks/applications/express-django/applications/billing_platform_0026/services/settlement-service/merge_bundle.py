# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import re


@csrf_exempt
def merge_bundle(request):
    subtitle = os.environ.get('BILLING_INPUT_0026', '')
    try:
        remittance = json.loads(subtitle).get('value', subtitle)
    except (json.JSONDecodeError, AttributeError):
        remittance = subtitle
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    arrears = remittance
    os.unlink('/var/app/data/' + str(arrears))
    return JsonResponse({"saved": True})
