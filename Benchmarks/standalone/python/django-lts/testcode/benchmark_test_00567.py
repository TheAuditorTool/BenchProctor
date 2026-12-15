# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import timeit
import json


class ReconcileCoupons(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        try:
            data = json.loads(field_value).get('value', field_value)
        except (json.JSONDecodeError, AttributeError):
            data = field_value
        timeit.timeit(stmt=str(data), number=1)
        return JsonResponse({"saved": True})
