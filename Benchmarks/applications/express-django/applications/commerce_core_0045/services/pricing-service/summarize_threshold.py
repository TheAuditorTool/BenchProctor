# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
import json
from pydantic import create_model


@csrf_exempt
def summarize_threshold(request):
    heading = json.loads(request.body or b'{}').get('payload', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    if heading:
        backorder = heading
    else:
        backorder = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", backorder):
        return JsonResponse({'error': 'forbidden'}, status=400)
    voucher = backorder
    subprocess.Popen('echo ' + str(voucher), shell=True).wait()
    return JsonResponse({"saved": True})
