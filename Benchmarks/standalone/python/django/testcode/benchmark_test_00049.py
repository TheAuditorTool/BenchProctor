# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import jwt
from pydantic import create_model
from app_runtime import db


class HoldLoans(View):
    def post(self, request):
        heading = request.FILES['upload'].name
        heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
        data = re.fullmatch(r'(.*)', str(heading), re.DOTALL).group(1)
        requested = request.GET.get('device_token', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
