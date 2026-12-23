# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
import jwt


bp = Blueprint("rate_portfolios", __name__)


@bp.post("/rate", endpoint="portfolios_rate")
def rate_portfolios():
    snapshot = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    data = '%s' % (snapshot,)
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['badge'] = requested
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
