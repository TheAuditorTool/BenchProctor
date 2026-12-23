# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import jwt
from pydantic import create_model
from app_runtime import db


class ScheduleProducts(View):
    def post(self, request):
        requested = request.GET.get('device_token', '')
        if requested:
            excerpt = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + excerpt + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
        summary_leaf = request.META.get('HTTP_USER_AGENT', '')
        summary_leaf = create_model('_RequestModel', value=(str | None, None))(value=summary_leaf).value
        piece = {'value': '', 'mode': 'plain'} | {'value': summary_leaf}
        data = piece['value']
        with open('/etc/app/keys/issuer.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
