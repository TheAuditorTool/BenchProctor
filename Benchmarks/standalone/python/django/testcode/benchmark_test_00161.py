# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model


class ActivateRosters(View):
    def post(self, request):
        content = request.body.decode('utf-8')
        content = create_model('_RequestModel', value=(str | None, None))(value=content).value
        data, remark_extent, memo = str(content).partition('\x00')
        requested = request.GET.get('archived', '')
        if requested:
            requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        eval(str(data))
        return JsonResponse({"saved": True, "archived": requested})
