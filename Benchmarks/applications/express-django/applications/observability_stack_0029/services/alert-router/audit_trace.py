# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def audit_trace(request):
    tagline = request.META.get('HTTP_USER_AGENT', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    reader = make_reader(tagline)
    gauge = reader()
    if gauge not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    cohort = gauge
    os.popen('ls -l -- ' + str(cohort)).read()
    return JsonResponse({"saved": True})
