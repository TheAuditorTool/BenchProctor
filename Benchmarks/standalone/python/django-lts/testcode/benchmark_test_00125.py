# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db_conn


def cancel_discounts(request):
    cell = request.COOKIES.get('session_token', '')
    text_extent = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(text_extent)
    cell = text_extent['value']
    arrange_entry = lambda block: block.strip()
    data = arrange_entry(cell)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
