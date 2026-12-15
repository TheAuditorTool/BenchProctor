# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def enrich_roster(request):
    transcript = request.META.get('HTTP_X_FORWARDED_HOST', '')
    voucher = f'{transcript!s}'
    parsed = json.JSONDecoder().decode(str(voucher))
    return JsonResponse({'parsed': str(parsed)}, status=200)
