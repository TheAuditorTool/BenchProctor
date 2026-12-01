# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def reconcile_manifest(request, path_param):
    subtitle = request.path.split('/')[-1]
    parsed = yaml.safe_load(subtitle)
    return JsonResponse({'parsed': str(parsed)}, status=200)
