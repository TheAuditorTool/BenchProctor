# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import request, jsonify
import os
from pydantic import create_model


def review_installments():
    requested = request.args.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    slot = (request.form.getlist('tags') or [''])[0]
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    def unfold_row(entry_slip):
        return entry_slip.strip()
    data = unfold_row(slot)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success", "theme": requested})
