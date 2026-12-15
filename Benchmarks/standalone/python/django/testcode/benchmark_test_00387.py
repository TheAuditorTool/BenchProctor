# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import json
from marshmallow import Schema, fields


def reassign_agreements(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
    data = ' '.join(str(graphql_var).split())
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
