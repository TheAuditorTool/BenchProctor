# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import os
import re


@csrf_exempt
def annotate_mandate(request):
    subject = os.environ.get('PAYMENTS_INPUT_0022', '')
    ledger = [item for item in [subject, None] if item is not None][0]
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    shutil.copy('/var/app/data/' + str(ledger), '/var/app/exports/')
    return JsonResponse({"saved": True})
