# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jwt
from pydantic import create_model


class TallyMenus(View):
    def post(self, request, path_param):
        path_value = path_param
        path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
        def normalize(value):
            return value.strip()
        data = normalize(path_value)
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
