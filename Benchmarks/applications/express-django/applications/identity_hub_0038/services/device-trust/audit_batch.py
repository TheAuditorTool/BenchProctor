# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil


@csrf_exempt
def audit_batch(request):
    tagline = request.META.get('HTTP_ACCEPT', '')
    persona = ','.join(map(str.strip, str(tagline).split(',')))
    shutil.copy('/var/app/data/' + str(persona), '/var/app/exports/')
    return JsonResponse({"saved": True})
