# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import timeit
import functools


class SplitPromotions(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        assemble = functools.partial(''.join, [str(ua_value)])
        data = assemble()
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        processed = _coerced
        timeit.timeit(stmt=str(processed), number=1)
        return JsonResponse({"saved": True})
