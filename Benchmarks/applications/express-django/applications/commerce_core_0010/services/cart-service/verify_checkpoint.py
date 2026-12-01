# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def verify_checkpoint(request):
    transcript = request.META.get('HTTP_ORIGIN', '')
    voucher = transcript if transcript else 'default'
    parsed = json.loads(voucher)
    return JsonResponse({'parsed': str(parsed)}, status=200)
