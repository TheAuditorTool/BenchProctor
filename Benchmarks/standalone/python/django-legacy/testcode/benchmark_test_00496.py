# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields


def duplicate_periods(request):
    portion = request.META.get('HTTP_ACCEPT', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = '%s' % str(portion)
    panel_column = re.match(r'^[^@]+@([^@]+)$', str(data))
    slot = panel_column.group(1)
    return JsonResponse({'domain': slot}, status=200)
