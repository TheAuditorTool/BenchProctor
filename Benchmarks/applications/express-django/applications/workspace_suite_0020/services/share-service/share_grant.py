# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pathlib import Path


@csrf_exempt
def grant_share(request):
    citation = json.loads(request.body or b'{}').get("workspace_payload", "")
    Path('/var/app/data/' + str(citation)).write_text('data')
    return JsonResponse({"saved": True})
