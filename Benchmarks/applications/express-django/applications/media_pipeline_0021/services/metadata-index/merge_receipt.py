# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def merge_receipt(request):
    citation = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    montage = citation if citation else 'default'
    parsed = yaml.safe_load(montage)
    return JsonResponse({'parsed': str(parsed)}, status=200)
