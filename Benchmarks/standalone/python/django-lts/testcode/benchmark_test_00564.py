# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


def cancel_warranties(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '%s' % str(path_value)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    processed = data
    os.popen('ls -l -- ' + str(processed)).read()
    return JsonResponse({"saved": True})
