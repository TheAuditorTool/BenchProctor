# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def reconcile_macro(request, path_param):
    snippet = request.path.split('/')[-1]
    strip_value = lambda v: v.strip()
    grievance = strip_value(snippet)
    parsed = json.JSONDecoder().decode(str(grievance))
    return JsonResponse({'parsed': str(parsed)}, status=200)
