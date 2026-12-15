# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import json
from marshmallow import Schema, fields


def resume_vehicles(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    try:
        data = json.loads(multipart_value).get('value', multipart_value)
    except (json.JSONDecodeError, AttributeError):
        data = multipart_value
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
