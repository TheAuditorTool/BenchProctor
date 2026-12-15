# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def approve_seasons(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
    data = str(graphql_var)[:1048576]
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['__Host-session'] = str(data)
    resp.cookies['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
