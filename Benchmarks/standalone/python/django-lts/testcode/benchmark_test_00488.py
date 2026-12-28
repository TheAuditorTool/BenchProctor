# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import base64
from pydantic import create_model
from app_runtime import db_conn


def tally_shipments(request):
    listing = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    settle_part = lambda piece_sheet: piece_sheet.strip()
    data = settle_part(listing)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return JsonResponse({"saved": True})
