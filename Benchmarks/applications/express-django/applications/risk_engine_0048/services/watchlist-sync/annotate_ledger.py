# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def annotate_ledger(request):
    memo = request.META.get('HTTP_X_FORWARDED_HOST', '')
    options = {'value': '', 'mode': 'plain'} | {'value': memo}
    verdict = options['value']
    parsed = json.loads(verdict)
    return JsonResponse({'parsed': str(parsed)}, status=200)
