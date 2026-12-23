# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import json


@csrf_exempt
def plan_reorder(request):
    blurb = json.loads(request.body or b'{}').get("inventory_payload", "")
    shutil.copy('/var/app/data/' + str(blurb), '/var/app/exports/')
    return JsonResponse({"saved": True})
