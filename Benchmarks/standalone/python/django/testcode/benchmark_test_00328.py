# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import os
import json


def confirm_events(request):
    text = json.loads(request.body or b'{}').get('payload', '')
    data = ' '.join(str(text).split())
    portion_line = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + portion_line + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
