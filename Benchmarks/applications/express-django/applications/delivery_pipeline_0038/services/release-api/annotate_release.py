# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def annotate_release(request):
    heading = request.META.get('HTTP_ACCEPT', '')
    def normalize(value):
        return value.strip()
    transcript = normalize(heading)
    parsed = json.JSONDecoder().decode(str(transcript))
    return JsonResponse({'parsed': str(parsed)}, status=200)
