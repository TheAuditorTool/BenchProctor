# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def annotate_snapshot(request):
    subtitle = request.META.get('HTTP_X_FORWARDED_HOST', '')
    if subtitle:
        persona = subtitle
    else:
        persona = ''
    parsed = json.JSONDecoder().decode(str(persona))
    return JsonResponse({'parsed': str(parsed)}, status=200)
