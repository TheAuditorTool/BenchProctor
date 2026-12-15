# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from marshmallow import Schema, fields


def finalize_carts(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    buffer = io.StringIO()
    buffer.write(str(forwarded_host))
    data = buffer.getvalue()
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['__Host-session'] = str(data)
    resp.cookies['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
