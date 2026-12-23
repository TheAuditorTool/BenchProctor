# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def audit_digest(request):
    excerpt = request.META.get('HTTP_REFERER', '')
    consignment = ' '.join(str(excerpt).split())
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(consignment))
    return JsonResponse({"saved": True})
