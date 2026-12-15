# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def reassign_contacts(request, path_param):
    path_value = path_param
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    reader = make_reader(path_value)
    data = reader()
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
