# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
import subprocess


@csrf_exempt
def render_thumbnail(request):
    quotation = json.loads(request.body or b'{}').get("media_payload", "")
    if not re.fullmatch("^(asc|desc|name|created)$", str(quotation)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    montage = quotation
    subprocess.check_output('ls -l -- ' + str(montage), shell=True)
    return JsonResponse({"saved": True})
