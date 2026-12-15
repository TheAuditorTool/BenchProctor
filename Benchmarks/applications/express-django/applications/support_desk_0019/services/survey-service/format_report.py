# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import subprocess


@csrf_exempt
def format_report(request):
    note = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    grievance = str(note).replace('\x00', '')
    subprocess.Popen(['ls', '-l', '--', grievance], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
