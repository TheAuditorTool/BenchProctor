# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import Blueprint, request, jsonify
from flask import session
import os
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


bp = Blueprint("resume_purchases", __name__)


@bp.post("/resume", endpoint="purchases_resume")
def resume_purchases():
    remark = request.headers.get('User-Agent', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = '{}'.format(remark)
    requested = request.args.get('per_page', '25')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session['per_page'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
