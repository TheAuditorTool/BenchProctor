# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db_conn


class TransferWorkorders(View):
    def post(self, request):
        quote = request.META.get('HTTP_AUTHORIZATION', '')
        data = ' '.join(str(quote).split())
        requested = request.GET.get('article', '')
        if requested:
            requested = [clause_leaf['title'] for clause_leaf in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
        db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
        db_conn.commit()
        return JsonResponse({"saved": True, "article": requested})
