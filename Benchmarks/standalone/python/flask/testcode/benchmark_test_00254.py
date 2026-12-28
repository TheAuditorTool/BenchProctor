# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
import jwt
from pydantic import create_model


class CancelCoupons(MethodView):
    def post(self, path_param):
        listing = path_param
        listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
        data = '%s' % (listing,)
        with open('/etc/app/keys/issuer.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
