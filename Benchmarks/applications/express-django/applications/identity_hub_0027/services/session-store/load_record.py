# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json


@csrf_exempt
def load_record(request):
    subtitle = request.POST.get('multipart_field', '')
    try:
        persona = json.loads(subtitle).get('value', subtitle)
    except (json.JSONDecodeError, AttributeError):
        persona = subtitle
    requests.get(str(persona), allow_redirects=False)
    return JsonResponse({"saved": True})
