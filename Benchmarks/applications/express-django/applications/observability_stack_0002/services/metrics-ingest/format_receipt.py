# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields
from pathlib import Path


@csrf_exempt
def format_receipt(request):
    headline = request.META.get('HTTP_X_FORWARDED_FOR', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    fields = {'value': headline}
    cohort = fields.get('value', '')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, cohort))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    gauge = full_path
    Path(gauge).write_text('data')
    return JsonResponse({"saved": True})
