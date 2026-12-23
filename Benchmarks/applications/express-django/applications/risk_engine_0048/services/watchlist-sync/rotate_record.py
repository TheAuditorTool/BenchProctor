# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


@csrf_exempt
def rotate_record(request):
    memo = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    verdict = '%s' % (memo,)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    verdict = destinations.get(str(verdict), 'https://status.pycdn.io/health')
    requests.head(str(verdict), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
