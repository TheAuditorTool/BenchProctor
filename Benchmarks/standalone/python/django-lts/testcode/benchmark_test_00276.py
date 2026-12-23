# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db_conn


class ClosePickups(View):
    def post(self, request):
        requested = request.GET.get('offset', '0')
        try:
            requested = int(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid integer'}, status=400)
        block = request.META.get('HTTP_AUTHORIZATION', '')
        data = bytes.fromhex(block).decode('utf-8', 'ignore')
        db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
        db_conn.commit()
        return JsonResponse({"saved": True, "offset": requested})
