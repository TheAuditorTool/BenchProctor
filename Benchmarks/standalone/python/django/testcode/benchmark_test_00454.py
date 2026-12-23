# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


def list_shifts(request):
    sample = request.COOKIES.get('session_token', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = '{}'.format(sample)
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
