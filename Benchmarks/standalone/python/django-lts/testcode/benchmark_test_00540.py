# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from marshmallow import Schema, fields


def merge_tasks(request):
    requested = request.GET.get('tab', 'summary')
    block = request.COOKIES.get('session_token', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    page_part = io.StringIO()
    page_part.write(str(block))
    data = page_part.getvalue()
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
