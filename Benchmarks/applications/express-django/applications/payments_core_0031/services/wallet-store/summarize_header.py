# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import re
from marshmallow import Schema, fields


@csrf_exempt
def summarize_header(request):
    notice = request.body.decode('utf-8')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    disbursement = re.fullmatch(r'(.*)', str(notice), re.DOTALL).group(1)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    disbursement = destinations.get(str(disbursement), 'https://status.pycdn.io/health')
    requests.head(str(disbursement), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
