# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import re


@csrf_exempt
def reconcile_receipt(request):
    caption = request.META.get('HTTP_ACCEPT', '')
    try:
        headline = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        headline = caption
    if not re.fullmatch("^(asc|desc|name|created)$", str(headline)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.unlink('/var/app/data/' + str(headline))
    return JsonResponse({"saved": True})
