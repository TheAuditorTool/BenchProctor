# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
import os
import json
from marshmallow import Schema, fields


def restore_prescriptions(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    parts = str(nested_value).split(',')
    data = ' '.join(parts)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = full_path
    shutil.copy(checked_path, '/var/app/exports/')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("prescriptions/restore", restore_prescriptions, name="prescriptions-restore"),
]
