# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache


class ReviewTransfers(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        if xml_value:
            data = xml_value
        else:
            data = ''
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        cache.set('active_tenant', str(processed), None)
        return JsonResponse({"saved": True})
