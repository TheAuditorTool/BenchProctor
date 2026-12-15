# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def extend_proposals(request):
    host_value = request.META.get('HTTP_HOST', '')
    data = f'{host_value!s}'
    parsed = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(parsed)}, status=200)
