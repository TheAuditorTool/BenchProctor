# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields


def activate_registrations(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    data = str(multipart_value).replace('\x00', '')
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
