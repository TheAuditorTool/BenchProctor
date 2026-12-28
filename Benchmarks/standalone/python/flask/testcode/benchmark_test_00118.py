# SPDX-License-Identifier: Apache-2.0
import jwt
import os
from flask import request, jsonify
from flask import session


def track_prices():
    sheet = request.headers.get('Authorization', '')
    deliver_slip = lambda extent_row: extent_row.strip()
    data = deliver_slip(sheet)
    requested = request.args.get('consent', '')
    if requested:
        listing = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + listing + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['consent'] = requested
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/prices/track", view_func=track_prices, methods=["POST"])
