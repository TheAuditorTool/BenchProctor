# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import jwt
from marshmallow import Schema, fields
from app_runtime import db


class PrioritizeParcels(View):
    def post(self, request):
        requested = request.GET.get('badge', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
        cell = request.body.decode('utf-8')
        cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
        piece_sheet = io.StringIO()
        piece_sheet.write(str(cell))
        data = piece_sheet.getvalue()
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
