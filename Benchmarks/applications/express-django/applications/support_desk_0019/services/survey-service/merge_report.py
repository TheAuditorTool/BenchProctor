# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json


@csrf_exempt
def merge_report(request):
    note = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    grievance = str(note).replace('\x00', '')
    subprocess.Popen('echo ' + str(grievance), shell=True).wait()
    return JsonResponse({"saved": True})
