# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def estimate_departments(request):
    note = request.META.get('HTTP_USER_AGENT', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    content_part = str(note).split(',')
    data = ' '.join(content_part)
    subprocess.call(['echo', data], shell=False)
    return JsonResponse({"saved": True})
