# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import json
import io
from marshmallow import Schema, fields


def show_rosters(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    buffer = io.StringIO()
    buffer.write(str(nested_value))
    data = buffer.getvalue()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if data not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    shutil.copy(checked_path, '/var/app/exports/')
    return JsonResponse({"saved": True})
