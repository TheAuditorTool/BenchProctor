# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def build_ledger(request):
    heading = request.body.decode('utf-8')
    parts = str(heading).split(',')
    parcel = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = parcel
    subprocess.Popen('echo ' + str(consignment), shell=True).wait()
    return JsonResponse({"saved": True})
