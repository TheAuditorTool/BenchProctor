# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer


def pause_workorders(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    match {'value': auth_header}:
        case {'value': data}:
            pass
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)


urlpatterns = [
    path("workorders/pause", pause_workorders, name="workorders-pause"),
]
