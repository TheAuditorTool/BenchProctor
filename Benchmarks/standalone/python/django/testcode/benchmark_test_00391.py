# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields


def approve_coupons(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return JsonResponse({"saved": True})
