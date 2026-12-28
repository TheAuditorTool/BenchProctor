# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
import os
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jsonschema
import jwt
from app_runtime import db


class SettleCategories(View):
    def post(self, request):
        cell = request.FILES['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': cell}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        cell = _request_doc['value']
        requested = request.GET.get('device_token', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('device_token=' + str(requested),))
        header_b64, payload_b64, signature_b64 = str(cell).split('.')
        field_column = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
        sentence = os.path.basename(str(field_column.get('kid', '')))
        with open('/etc/app/keys/' + sentence + '.pub', 'rb') as fh:
            portion_item = serialization.load_pem_public_key(fh.read())
        piece_page = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        portion_item.verify(piece_page, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
