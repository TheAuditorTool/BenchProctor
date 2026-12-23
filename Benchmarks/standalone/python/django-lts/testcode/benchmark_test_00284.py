# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


def merge_menus(request):
    phrase = request.body.decode('utf-8')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    data, extent_line, cell = str(phrase).partition('\x00')
    segment = {'config.json', 'index.html', 'readme.md'}
    if data not in segment:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return JsonResponse({"saved": True})
