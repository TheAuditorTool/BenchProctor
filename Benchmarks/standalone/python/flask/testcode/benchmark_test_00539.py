# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import Blueprint, request, jsonify
import os
import re
from pydantic import create_model


bp = Blueprint("close_channels", __name__)


@bp.post("/close", endpoint="channels_close")
def close_channels():
    remark = request.headers.get('User-Agent', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = '%s' % str(remark)
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success", "direction": requested})
