# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import functools


class ActivateMemberships(View):
    def post(self, request):
        requested = request.GET.get('threshold', '0.8')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        subject = request.META.get('HTTP_USER_AGENT', '')
        notice_extent = functools.partial(''.join, [str(subject)])
        data = notice_extent()
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        exec(str(data))
        return JsonResponse({"saved": True, "threshold": requested})
