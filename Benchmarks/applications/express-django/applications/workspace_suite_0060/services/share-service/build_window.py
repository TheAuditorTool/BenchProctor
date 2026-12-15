# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import subprocess
from pydantic import create_model


@csrf_exempt
def build_window(request):
    remark = json.loads(request.body or b'{}').get('payload', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    headline = json.loads(remark).get('value', '')
    subprocess.call(['echo', headline], shell=False)
    return JsonResponse({"saved": True})
