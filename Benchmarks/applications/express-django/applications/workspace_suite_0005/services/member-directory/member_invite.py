# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pathlib import Path


@csrf_exempt
def invite_member(request):
    heading = json.loads(request.body or b'{}').get("workspace_payload", "")
    caption = os.path.join('/var/app/data', os.path.basename(heading))
    Path(caption).write_text('data')
    return JsonResponse({"saved": True})
