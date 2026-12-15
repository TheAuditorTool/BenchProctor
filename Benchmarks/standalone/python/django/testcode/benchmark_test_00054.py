# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.contrib.auth.models import User


class LockDrivers(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
        data = ' '.join(str(referer_value).split())
        matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
        return JsonResponse({'matches': matches}, status=200)
