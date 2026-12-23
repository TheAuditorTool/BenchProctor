# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def export_report(request):
    remark = request.META.get('HTTP_ACCEPT', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    remittance = remark if remark else 'default'
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', remittance)
    return JsonResponse({"saved": True})
