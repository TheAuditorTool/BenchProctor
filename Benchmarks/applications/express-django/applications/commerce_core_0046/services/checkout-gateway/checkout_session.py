# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json


@csrf_exempt
def start_checkout(request):
    snippet = json.loads(request.body or b'{}').get("orders_payload", "")
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, snippet))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    backorder = full_path
    os.replace('/var/app/uploads/incoming.tmp', backorder)
    return JsonResponse({"saved": True})
