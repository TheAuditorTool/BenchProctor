# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields
from app_runtime import db


def extend_venues(request):
    sentence = request.META.get('HTTP_USER_AGENT', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data, _sep, _rest = str(sentence).partition('\x00')
    requested = request.GET.get('task', '')
    if requested:
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('task=' + str(requested),))
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True})
