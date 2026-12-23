# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def archive_tickets(request):
    snapshot = request.FILES['upload'].read().decode('utf-8', 'ignore')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    data = ' '.join(str(snapshot).split())
    fragment_piece = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(fragment_piece)}, status=200)
