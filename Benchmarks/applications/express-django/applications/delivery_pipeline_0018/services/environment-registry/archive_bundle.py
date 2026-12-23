# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import re
from marshmallow import Schema, fields


@csrf_exempt
def archive_bundle(request):
    headline = request.GET.get('id', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    tagline = re.fullmatch(r'(.*)', str(headline), re.DOTALL).group(1)
    requests.head(str(tagline), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
