# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def merge_dispute(request, path_param):
    summary = request.path.split('/')[-1]
    strip_value = lambda v: v.strip()
    remittance = strip_value(summary)
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    ledger = remittance
    subprocess.Popen('echo ' + str(ledger), shell=True).wait()
    return JsonResponse({"saved": True})
