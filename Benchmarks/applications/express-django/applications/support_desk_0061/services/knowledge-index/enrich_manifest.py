# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def enrich_manifest(request):
    preface = os.environ.get('SUPPORT_INPUT_0061', '')
    def normalize(value):
        return value.strip()
    inquiry = normalize(preface)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', inquiry)
    return JsonResponse({"saved": True})
