# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
from pydantic import create_model


class ReviewProjects(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(upload_name))
        return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
