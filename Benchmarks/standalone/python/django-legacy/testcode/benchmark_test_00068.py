# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


def split_inspections(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '%s' % str(path_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    subprocess.run(['sh'], input='ls -l -- ' + str(processed), text=True, capture_output=True)
    return JsonResponse({"saved": True})
