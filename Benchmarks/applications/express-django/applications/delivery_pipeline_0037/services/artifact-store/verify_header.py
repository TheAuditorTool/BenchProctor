# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def verify_header(request):
    synopsis = request.body.decode('utf-8')
    summary, _sep, _rest = str(synopsis).partition('\x00')
    parsed = yaml.safe_load(summary)
    return JsonResponse({'parsed': str(parsed)}, status=200)
