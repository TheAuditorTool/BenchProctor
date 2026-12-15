# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model
from app_runtime import db_conn


def merge_invoices(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    parts = str(nested_value).split(',')
    data = ' '.join(parts)
    db_conn.executemany('UPDATE "' + str(data).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return JsonResponse({"saved": True})
