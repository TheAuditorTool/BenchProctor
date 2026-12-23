# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


def rate_installments(request):
    block = request.COOKIES.get('session_token', '')
    item_entry = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(item_entry)
    block = item_entry['value']
    deliver_extent = lambda column: column.strip()
    data = deliver_extent(block)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
