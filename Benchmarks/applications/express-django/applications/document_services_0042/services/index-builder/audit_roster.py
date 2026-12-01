# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def audit_roster(request, path_param):
    subtitle = request.path.split('/')[-1]
    strip_value = lambda v: v.strip()
    addendum = strip_value(subtitle)
    subprocess.run(['echo', addendum], shell=False)
    return JsonResponse({"saved": True})
