# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import os
import json


@csrf_exempt
def invoke_connector(request):
    caption = json.loads(request.body or b'{}').get("integrations_payload", "")
    footnote = os.path.join('/var/app/data', os.path.basename(caption))
    shutil.copy(footnote, '/var/app/exports/')
    return JsonResponse({"saved": True})
