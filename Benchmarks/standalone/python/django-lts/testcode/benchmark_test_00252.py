# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import json
from pydantic import create_model


def activate_discounts(request):
    clause = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = '%s' % (clause,)
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
