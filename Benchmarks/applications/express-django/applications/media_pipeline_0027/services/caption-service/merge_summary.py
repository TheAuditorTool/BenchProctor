# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def merge_summary(request):
    subject = request.META.get('HTTP_REFERER', '')
    montage = str(subject).replace('\x00', '')
    if montage not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.check_output('ls -l -- ' + str(montage), shell=True)
    return JsonResponse({"saved": True})
