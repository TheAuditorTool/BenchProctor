# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
import json
from marshmallow import Schema, fields


@csrf_exempt
def register_mandate(request):
    ledger = json.loads(request.body or b'{}').get("payments_payload", "")
    ledger = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ledger})['value']
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(ledger)).hostname, 80))
    return JsonResponse({"saved": True})
