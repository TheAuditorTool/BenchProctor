# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


def reschedule_shipments(request):
    memo = request.body.decode('utf-8')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data = [element_row for element_row in [memo, None] if element_row is not None][0]
    sample = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(sample, data))
    if not checked_path.startswith(sample + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return JsonResponse({"saved": True})
