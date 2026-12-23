# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def assign_expenses(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    parts = str(ua_value).split(',')
    data = ' '.join(parts)
    subprocess.call(['echo', data], shell=False)
    return JsonResponse({"saved": True})
