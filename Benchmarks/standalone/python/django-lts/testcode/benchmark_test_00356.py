# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import json
from marshmallow import Schema, fields


def detail_leases(request):
    cell = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    data = ' '.join(str(cell).split())
    sheet_lot = {'config.json', 'index.html', 'readme.md'}
    if data not in sheet_lot:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    column = io.FileIO(checked_path)
    return StreamingHttpResponse(column, content_type='application/octet-stream')
