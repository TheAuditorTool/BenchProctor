# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path


@csrf_exempt
def fetch_ledger(request):
    subtitle = request.GET.get('id', '')
    addendum = ' '.join(str(subtitle).split())
    dossier = os.path.join('/var/app/data', os.path.basename(addendum))
    Path(dossier).write_text('data')
    return JsonResponse({"saved": True})
