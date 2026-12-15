# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import functools
from pydantic import create_model
from app_runtime import db


def suspend_expenses(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    assemble = functools.partial(''.join, [str(graphql_var)])
    data = assemble()
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return JsonResponse({'record': dict(record) if record else None}, status=200)
