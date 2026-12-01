# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import re


@csrf_exempt
def apply_template(request):
    wording = json.loads(request.body or b'{}').get("workspace_payload", "")
    if not re.fullmatch("^(asc|desc|name|created)$", str(wording)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    note = wording
    os.unlink('/var/app/data/' + str(note))
    return JsonResponse({"saved": True})
