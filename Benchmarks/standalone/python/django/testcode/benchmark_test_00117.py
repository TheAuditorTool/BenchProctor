# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model
from app_runtime import db


def duplicate_credits(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    parts = str(graphql_var).split(',')
    data = ' '.join(parts)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
