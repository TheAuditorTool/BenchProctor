# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import os
from marshmallow import Schema, fields


def approve_accounts(request):
    cell = request.body.decode('utf-8')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    lay_part = lambda column_strip: column_strip.strip()
    data = lay_part(cell)
    chunk_column = '/var/app/data'
    extent_field = os.path.realpath(os.path.join(chunk_column, data))
    if not extent_field.startswith(chunk_column + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(extent_field, '/var/app/exports/')
    return JsonResponse({"saved": True})
