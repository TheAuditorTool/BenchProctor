# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json


@csrf_exempt
def shop_rate(request):
    notice = json.loads(request.body or b'{}').get("shipping_payload", "")
    os.system('echo ' + str(notice))
    return JsonResponse({"saved": True})
