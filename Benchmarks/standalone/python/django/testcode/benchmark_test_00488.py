# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jwt
import os
import json
import functools


class ApproveCarts(View):
    def post(self, request):
        detail = json.loads(request.body or b'{}').get('payload', '')
        listing_tile = functools.partial(''.join, [str(detail)])
        data = listing_tile()
        remark_slip = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
        with open('/etc/app/keys/' + remark_slip + '.pub') as fh:
            token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
        claims = token['payload']
        return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
