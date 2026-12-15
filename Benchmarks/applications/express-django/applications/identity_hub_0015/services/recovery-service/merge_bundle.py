# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def merge_bundle(request):
    citation = request.body.decode('utf-8')
    persona = [item for item in [citation, None] if item is not None][0]
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(persona))
    return JsonResponse({"saved": True})
