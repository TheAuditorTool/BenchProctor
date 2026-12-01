# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json


@csrf_exempt
def rotate_policy(request):
    summary = json.loads(request.body or b'{}').get('payload', '')
    if summary:
        grievance = summary
    else:
        grievance = ''
    subprocess.Popen('echo ' + str(grievance), shell=True).wait()
    return JsonResponse({"saved": True})
