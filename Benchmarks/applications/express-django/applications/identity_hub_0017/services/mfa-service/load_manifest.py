# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


@csrf_exempt
def load_manifest(request, path_param):
    notice = request.path.split('/')[-1]
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    parts = str(notice).split(',')
    persona = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    subject = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.head(str(subject), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
