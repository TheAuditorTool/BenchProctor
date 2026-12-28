# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import json
from app_runtime import db_conn


class ReopenVisits(View):
    def post(self, request):
        listing = json.loads(request.body or b'{}').get('payload', '')
        data = str(listing).replace('\x00', '')
        requested = request.GET.get('view', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
                return JsonResponse({'error': 'forbidden'}, status=400)
        db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
        db_conn.commit()
        return JsonResponse({"saved": True, "view": requested})
