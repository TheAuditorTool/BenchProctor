# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from pydantic import create_model
from django.contrib.auth.models import User


class CloseCoupons(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        strip_value = lambda v: v.strip()
        data = strip_value(nested_value)
        User.objects.extra(where=['id = %s'], params=[data]).first()
        return JsonResponse({"saved": True})
