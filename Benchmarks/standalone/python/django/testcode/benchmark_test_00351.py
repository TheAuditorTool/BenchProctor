# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer


def reassign_rentals(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    data = ','.join(map(str.strip, str(auth_header).split(',')))
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
