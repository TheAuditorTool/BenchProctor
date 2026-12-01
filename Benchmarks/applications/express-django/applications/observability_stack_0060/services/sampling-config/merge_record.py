# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def merge_record(request, path_param):
    memo = request.path.split('/')[-1]
    parts = str(memo).split(',')
    cohort = ' '.join(parts)
    parsed = json.loads(cohort)
    return JsonResponse({'parsed': str(parsed)}, status=200)
