# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import json
from pydantic import create_model


def split_badges(request):
    sentence = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = '%s' % (sentence,)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
