# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
import os
from flask import request, jsonify
import re
from app_runtime import db


class CancelCollections(MethodView):
    def post(self):
        quote = request.get_data(as_text=True)
        data = re.fullmatch(r'(.*)', str(quote), re.DOTALL).group(1)
        requested = request.args.get('badge', '')
        if requested:
            remark_column = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + remark_column + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
