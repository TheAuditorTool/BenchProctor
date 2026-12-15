# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import timeit
import json


class TallyTrips(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        try:
            data = json.loads(ua_value).get('value', ua_value)
        except (json.JSONDecodeError, AttributeError):
            data = ua_value
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        processed = _coerced
        timeit.timeit(stmt=str(processed), number=1)
        return JsonResponse({"saved": True})
