# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def validate_bundle(request):
    phrase = request.GET.get('id', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    backorder = [item for item in [phrase, None] if item is not None][0]
    s = socket.create_connection((urllib.parse.urlparse(str(backorder)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
