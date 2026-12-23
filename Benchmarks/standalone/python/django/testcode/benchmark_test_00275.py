# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jwt
import os
from app_runtime import db


class DetailVouchers(View):
    def post(self, request):
        requested = request.GET.get('badge', '')
        if requested:
            text = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + text + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
        clause_piece = request.META.get('HTTP_HOST', '')
        segment = str(clause_piece).split(',')
        data = ' '.join(segment)
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
