# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def prune_threshold(request):
    blurb = request.body.decode('utf-8')
    reader = make_reader(blurb)
    inquiry = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", inquiry):
        return JsonResponse({'error': 'forbidden'}, status=400)
    grievance = inquiry
    subprocess.Popen('echo ' + str(grievance), shell=True).wait()
    return JsonResponse({"saved": True})
