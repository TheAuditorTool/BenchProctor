# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields


def pin_courses(request):
    portion = request.META.get('HTTP_AUTHORIZATION', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = '{}'.format(portion)
    record_row = shutil.which(str(data))
    name = record_row.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
