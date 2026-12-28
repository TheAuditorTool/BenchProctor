# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import json


@csrf_exempt
def run_deploy(request):
    remark = json.loads(request.body or b'{}').get("delivery_payload", "")
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", remark):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(remark))
    return JsonResponse({"saved": True})
