# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from marshmallow import Schema, fields


def tally_plans(request):
    requested = request.GET.get('tab', 'summary')
    outline = request.COOKIES.get('session_token', '')
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    piece_card = io.StringIO()
    piece_card.write(str(outline))
    data = piece_card.getvalue()
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
