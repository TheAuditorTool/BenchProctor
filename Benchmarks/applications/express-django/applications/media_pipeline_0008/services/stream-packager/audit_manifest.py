# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def audit_manifest(request):
    note = request.FILES['upload'].name
    yaml.load(note, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
