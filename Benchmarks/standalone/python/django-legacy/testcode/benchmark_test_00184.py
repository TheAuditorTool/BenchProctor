# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from pydantic import create_model


def transfer_suppliers(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    data = '%s' % (ua_value,)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
