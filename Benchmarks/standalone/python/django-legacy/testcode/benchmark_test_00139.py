# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields


def reconcile_wishlists(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
    sample = str(header_value).split(',')
    data = ' '.join(sample)
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
