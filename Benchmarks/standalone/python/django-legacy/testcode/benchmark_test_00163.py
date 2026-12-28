# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


def estimate_teams(request, path_param):
    detail = path_param
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    data = '%s' % (detail,)
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+\\Z")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True})
