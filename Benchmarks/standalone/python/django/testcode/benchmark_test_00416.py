# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import io
from marshmallow import Schema, fields


def extend_teams(request):
    detail = request.FILES['upload'].read().decode('utf-8', 'ignore')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    page_unit = io.StringIO()
    page_unit.write(str(detail))
    data = page_unit.getvalue()
    piece = json.loads(data)
    return JsonResponse({'parsed': str(piece)}, status=200)
