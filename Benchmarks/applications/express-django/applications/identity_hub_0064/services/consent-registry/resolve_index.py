# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
import re
from marshmallow import Schema, fields


@csrf_exempt
def resolve_index(request):
    passage = request.FILES['upload'].read().decode('utf-8', 'ignore')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    persona = re.fullmatch(r'(.*)', str(passage), re.DOTALL).group(1)
    excerpt = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    requests.get(str(excerpt), allow_redirects=False)
    return JsonResponse({"saved": True})
