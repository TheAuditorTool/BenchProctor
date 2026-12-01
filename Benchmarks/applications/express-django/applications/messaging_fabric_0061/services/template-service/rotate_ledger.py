# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def rotate_ledger(request):
    footnote = request.GET.get('id', '')
    def normalize(value):
        return value.strip()
    bulletin = normalize(footnote)
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    memo = bulletin
    subprocess.run('echo ' + str(memo), shell=True)
    return JsonResponse({"saved": True})
