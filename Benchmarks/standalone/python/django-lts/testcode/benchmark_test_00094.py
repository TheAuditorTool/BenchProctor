# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
from pydantic import create_model


class FinalizeRegistrations(View):
    def post(self, request, path_param):
        path_value = path_param
        path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
        match {'value': path_value}:
            case {'value': data}:
                pass
        signer = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        if not verified:
            return JsonResponse({'error': 'invalid invite'}, status=403)
        return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
