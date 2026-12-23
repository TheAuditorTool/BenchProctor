# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jwt
from pydantic import create_model


def detail_facilities():
    portion = request.headers.get('User-Agent', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    def compose_record(section_sheet):
        return section_sheet.strip()
    data = compose_record(portion)
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
