# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import base64
import html
from django.http import HttpResponse
from marshmallow import Schema, fields


@csrf_exempt
def render_ledger(request):
    subject = request.COOKIES.get('session_token', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    persona = base64.b64decode(subject).decode('utf-8', 'ignore')
    handshake = html.escape(persona)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(handshake) + '</div>')
    return resp
