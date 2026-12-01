# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def normalize_snapshot(request):
    snippet = request.body.decode('utf-8')
    parts = str(snippet).split(',')
    arrears = ' '.join(parts)
    parsed = yaml.safe_load(arrears)
    return JsonResponse({'parsed': str(parsed)}, status=200)
