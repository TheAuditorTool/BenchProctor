# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import request, jsonify
import os
import re
from marshmallow import Schema, fields, validate, ValidationError


def rate_fulfillments():
    requested = request.args.get('per_page', '25')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    sentence = request.authorization.username if request.authorization else ''
    data = [field_lot for field_lot in [sentence, None] if field_lot is not None][0]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success", "per_page": requested})


def init_app(app):
    app.add_url_rule("/fulfillments/rate", view_func=rate_fulfillments, methods=["POST"])
