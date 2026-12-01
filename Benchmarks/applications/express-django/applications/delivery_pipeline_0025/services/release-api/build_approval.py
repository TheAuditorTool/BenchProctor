# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def build_approval(request):
    note = request.META.get('HTTP_AUTHORIZATION', '')
    os.system('echo ' + str(note))
    return JsonResponse({"saved": True})
