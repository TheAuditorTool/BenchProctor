# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import base64
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


def duplicate_bookings(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    def normalize(value):
        return value.strip()
    data = normalize(basic_user)
    page = request.GET.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True, "page": page})
