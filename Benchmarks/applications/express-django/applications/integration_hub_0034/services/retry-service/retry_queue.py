# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import json


@csrf_exempt
def queue_retry(request):
    note = json.loads(request.body or b'{}').get("integrations_payload", "")
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", note):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = note
    os.system('echo ' + str(caption))
    return JsonResponse({"saved": True})
