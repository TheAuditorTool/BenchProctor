# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


def transfer_positions(request):
    page = request.body.decode('utf-8')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = '{}'.format(page)
    portion_piece = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = portion_piece.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
