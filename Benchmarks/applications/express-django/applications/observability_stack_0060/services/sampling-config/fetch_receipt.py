# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def fetch_receipt(request):
    memo = request.POST.get('field', '')
    strip_value = lambda v: v.strip()
    cohort = strip_value(memo)
    if cohort not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    gauge = cohort
    subprocess.Popen('echo ' + str(gauge), shell=True).wait()
    return JsonResponse({"saved": True})
