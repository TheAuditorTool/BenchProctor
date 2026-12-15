# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model
from app_runtime import db


def reconcile_surveys(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    parts = []
    for token in str(graphql_var).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
