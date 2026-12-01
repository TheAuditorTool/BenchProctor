# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db


@csrf_exempt
def audit_metric(request):
    with open('/etc/app/config.json', 'r') as fh:
        memo = fh.read()
    db.execute('SELECT * FROM "' + str(memo).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
