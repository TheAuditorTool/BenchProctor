# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def pin_facilities(request):
    clause = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = str(clause).replace('\x00', '')
    outline_sheet = yaml.safe_load(data)
    return JsonResponse({'parsed': str(outline_sheet)}, status=200)
