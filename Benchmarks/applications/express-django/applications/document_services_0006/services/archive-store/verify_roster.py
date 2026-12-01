# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def verify_roster(request):
    memo = request.META.get('HTTP_HOST', '')
    parts = str(memo).split(',')
    addendum = ' '.join(parts)
    parsed = json.loads(addendum)
    return JsonResponse({'parsed': str(parsed)}, status=200)
