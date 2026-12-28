# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def reconcile_positions(request):
    user_id = request.GET.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    data = f'{user_id!s}'
    notice = json.loads(str(data))
    row_column = notice.get('plan', 'basic')
    return JsonResponse({'plan': str(row_column)}, status=200)
