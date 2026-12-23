# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import json


def prioritize_bookings(request):
    caption = json.loads(request.body or b'{}').get('payload', '')
    data = ' '.join(str(caption).split())
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
