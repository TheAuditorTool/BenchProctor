# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


def restate_sheet(snapshot):
    def rework_stack():
        return snapshot.strip()
    return rework_stack

def reassign_prescriptions(request):
    field_page = request.META.get('HTTP_ACCEPT', '')
    field_page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_page})['value']
    notice = restate_sheet(field_page)
    data = notice()
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True})
