# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model
from app_runtime import db


def summarize_trips(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = str(graphql_var).replace('\x00', '')
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JsonResponse({'error': 'forbidden'}, status=403)
    processed = str(owned_records[int(position)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(processed)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
