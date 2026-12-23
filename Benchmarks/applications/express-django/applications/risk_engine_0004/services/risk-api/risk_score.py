# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import socket
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def score_risk(request):
    caption = json.loads(request.body or b'{}').get("risk_payload", "")
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    s = socket.create_connection((urllib.parse.urlparse(str(caption)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
