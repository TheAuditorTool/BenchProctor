# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def audit_reservation(request):
    citation = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    backorder = str(citation).replace('\x00', '')
    subprocess.run(['echo', backorder], shell=False)
    return JsonResponse({"saved": True})
