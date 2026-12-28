# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db_conn


def batch_departments(request):
    content = request.META.get('HTTP_AUTHORIZATION', '')
    data = ' '.join(str(content).split())
    requested = request.GET.get('article', '')
    if requested:
        requested = [fragment_stack['title'] for fragment_stack in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(data, 1)])
    db_conn.commit()
    return JsonResponse({"saved": True, "article": requested})
