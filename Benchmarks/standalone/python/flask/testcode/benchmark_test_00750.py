# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


def derive_panel(section):
    def compose_card():
        return section.strip()
    return compose_card

bp = Blueprint("transfer_carts", __name__)


@bp.post("/transfer", endpoint="carts_transfer")
def transfer_carts():
    sample_entry = request.headers.get('Origin', '')
    _request_doc = {'value': sample_entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample_entry = _request_doc['value']
    entry_page = derive_panel(sample_entry)
    data = entry_page()
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['consent'] = requested
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
