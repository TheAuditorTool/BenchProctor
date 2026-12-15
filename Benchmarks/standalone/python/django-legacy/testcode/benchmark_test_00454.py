# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from django.contrib.auth.models import User


class AssignInspections(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        data, _sep, _rest = str(ua_value).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        matches = len(User.objects.raw('SELECT * FROM auth_user ORDER BY ' + str(processed)))
        return JsonResponse({'matches': matches}, status=200)
