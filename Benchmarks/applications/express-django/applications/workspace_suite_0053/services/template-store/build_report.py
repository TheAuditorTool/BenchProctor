# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import yaml


@csrf_exempt
def build_report(request):
    tagline = request.POST.get('field', '')
    memo = unquote(tagline)
    parsed = yaml.safe_load(memo)
    return JsonResponse({'parsed': str(parsed)}, status=200)
