# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def plan_balances(request, path_param):
    requested = request.GET.get('duplicate_of', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['duplicate_of'] = requested
    path_value = path_param
    data = ','.join(map(str.strip, str(path_value).split(',')))
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return JsonResponse({'record': dict(record) if record else None}, status=200)
