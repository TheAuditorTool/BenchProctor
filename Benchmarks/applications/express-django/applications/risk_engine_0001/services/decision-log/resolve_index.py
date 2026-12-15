# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import os
from marshmallow import Schema, fields


@csrf_exempt
def resolve_index(request):
    heading = request.body.decode('utf-8')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    grievance = heading.decode('utf-8', 'ignore') if isinstance(heading, bytes) else heading
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, grievance))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    verdict = full_path
    shutil.copy(verdict, '/var/app/exports/')
    return JsonResponse({"saved": True})
