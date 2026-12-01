# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def reconcile_ledger(request):
    excerpt = request.body.decode('utf-8')
    persona = ' '.join(str(excerpt).split())
    subprocess.run('echo ' + str(persona), shell=True)
    return JsonResponse({"saved": True})
