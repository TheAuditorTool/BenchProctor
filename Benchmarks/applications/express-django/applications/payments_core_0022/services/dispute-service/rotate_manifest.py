# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import subprocess


@csrf_exempt
def rotate_manifest(request):
    subject = os.environ.get('PAYMENTS_INPUT_0022', '')
    ledger = ' '.join(str(subject).split())
    subprocess.Popen(['ls', '-l', '--', ledger], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
