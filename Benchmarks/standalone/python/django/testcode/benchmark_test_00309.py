# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jwt
import json
import functools


class TrackStores(View):
    def post(self, request):
        draft = json.loads(request.body or b'{}').get('payload', '')
        heading_block = functools.partial(''.join, [str(draft)])
        data = heading_block()
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
