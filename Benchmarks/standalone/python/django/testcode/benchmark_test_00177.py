# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import jwt
from pydantic import create_model


def pause_facilities(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data, _sep, _rest = str(basic_user).partition('\x00')
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
