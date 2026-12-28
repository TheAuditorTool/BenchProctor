# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from app_runtime import db_conn


class ReserveArticles(View):
    def post(self, request):
        sample = json.loads(request.body or b'{}').get('payload', '')
        parts = []
        for token in str(sample).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        db_conn.executemany('UPDATE "' + str(data).replace('"', '""') + '" SET locked = 1', [()])
        db_conn.commit()
        return JsonResponse({"saved": True})
