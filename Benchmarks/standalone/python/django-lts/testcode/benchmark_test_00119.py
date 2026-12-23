# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from app_runtime import db_conn


class SuspendGrants(View):
    def post(self, request):
        requested = request.GET.get('offset', '0')
        try:
            requested = int(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid integer'}, status=400)
        block = request.META.get('HTTP_AUTHORIZATION', '')
        data = bytes.fromhex(block).decode('utf-8', 'ignore')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db_conn.executemany('UPDATE users SET ' + str(data) + ' = NULL WHERE id = ?', [(1,)])
        db_conn.commit()
        return JsonResponse({"saved": True, "offset": requested})
