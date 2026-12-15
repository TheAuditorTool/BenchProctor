# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache


class CreateReceipts(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        strip_value = lambda v: v.strip()
        data = strip_value(forwarded_host)
        cache.set('active_tenant', str(data), None)
        return JsonResponse({"saved": True})
