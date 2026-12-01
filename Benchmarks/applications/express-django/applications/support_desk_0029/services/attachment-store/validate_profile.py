# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def validate_profile(request):
    transcript = request.META.get('HTTP_ORIGIN', '')
    parts = str(transcript).split(',')
    inquiry = ' '.join(parts)
    parsed = yaml.safe_load(inquiry)
    return JsonResponse({'parsed': str(parsed)}, status=200)
