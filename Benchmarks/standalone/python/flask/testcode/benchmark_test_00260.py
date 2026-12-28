# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify
from flask import session
import jsonschema


def collect_tile(portion):
    def deliver_slip():
        return portion.strip()
    return deliver_slip

def pin_shipments():
    cell_leaf = request.headers.get('Origin', '')
    _request_doc = {'value': cell_leaf}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell_leaf = _request_doc['value']
    snapshot = collect_tile(cell_leaf)
    data = snapshot()
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['consent'] = requested
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/shipments/pin", view_func=pin_shipments, methods=["POST"])
