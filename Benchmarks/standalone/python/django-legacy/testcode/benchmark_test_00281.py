# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields


def rank_allocations(request):
    portion = request.META.get('HTTP_AUTHORIZATION', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = '{}'.format(portion)
    sheet_batch = shutil.which(str(data)) or ''
    name = sheet_batch.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
