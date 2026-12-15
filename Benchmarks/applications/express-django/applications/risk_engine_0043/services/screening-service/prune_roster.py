# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import os


@csrf_exempt
def prune_roster(request):
    notice = os.environ.get('RISK_INPUT_0043', '')
    verdict = ','.join(map(str.strip, str(notice).split(',')))
    parsed = json.loads(verdict)
    return JsonResponse({'parsed': str(parsed)}, status=200)
