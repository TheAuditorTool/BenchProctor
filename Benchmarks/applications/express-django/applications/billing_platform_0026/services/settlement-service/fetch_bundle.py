# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def fetch_bundle(request):
    subtitle = request.META.get('HTTP_USER_AGENT', '')
    remittance = str(subtitle).replace('\x00', '')
    os.system('echo ' + str(remittance))
    return JsonResponse({"saved": True})
