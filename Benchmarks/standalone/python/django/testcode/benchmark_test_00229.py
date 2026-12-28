# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields


def create_categories(request):
    snapshot = request.META.get('HTTP_AUTHORIZATION', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    data = ','.join(map(str.strip, str(snapshot).split(',')))
    portion_line = shutil.which(str(data))
    if portion_line is not None:
        name = portion_line.rsplit('/', 1)[-1]
        return JsonResponse({'tool': name}, status=200)
    else:
        return JsonResponse({'error': 'tool not installed'}, status=404)
    return JsonResponse({"saved": True})
