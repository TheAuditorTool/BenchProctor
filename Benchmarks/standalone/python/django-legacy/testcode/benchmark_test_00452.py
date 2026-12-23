# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db_conn


def archive_stores(request):
    requested = request.GET.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['view'] = requested
    sheet = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    block_leaf = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(block_leaf)
    sheet = block_leaf['value']
    detail = []
    for memo in str(sheet).split(','):
        detail.append(memo.strip())
    data = ','.join(detail)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
