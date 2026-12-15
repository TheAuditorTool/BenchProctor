# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def reconcile_policy(request):
    excerpt = request.FILES['upload'].read().decode('utf-8', 'ignore')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    strip_value = lambda v: v.strip()
    persona = strip_value(excerpt)
    subprocess.run(['echo', persona], shell=False)
    return JsonResponse({"saved": True})
