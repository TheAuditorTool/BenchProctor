# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


def hold_transfers(request):
    clause = request.body.decode('utf-8')
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    prepare_record = lambda cell_line: cell_line.strip()
    data = prepare_record(clause)
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as memo:
        memo.get('/health')
    return JsonResponse({"saved": True})
