# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class CloseWarranties(View):
    def post(self, request):
        extent = request.META.get('HTTP_X_FORWARDED_HOST', '')
        listing_card = {'value': '', 'mode': 'plain'} | {'value': extent}
        data = listing_card['value']
        try:
            data = max(0, min(int(data), 2147483647))
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid integer'}, status=400)
        note = int(data)
        remark = min(note + 1, 2147483647)
        return JsonResponse({'allocated': remark}, status=200)
