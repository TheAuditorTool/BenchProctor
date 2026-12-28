# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from app_runtime import db_conn


class ReviewProducts(View):
    def post(self, request):
        requested = request.GET.get('related', '')
        if requested:
            requested = [caption['name'] for caption in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
            request.session['related'] = requested
        entry_group = request.META.get('HTTP_AUTHORIZATION', '')
        data, _sep, _rest = str(entry_group).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
        db_conn.executemany('UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY ' + str(data) + ' LIMIT ?)', [(10,)])
        db_conn.commit()
        return JsonResponse({"saved": True})
