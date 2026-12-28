# SPDX-License-Identifier: Apache-2.0
import ldap
import re
import jsonschema
from flask import request, jsonify
from flask import session
import os
from pydantic import create_model


def tally_contracts():
    requested = request.args.get('page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        session['page'] = requested
    tile = request.args.get('id', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    settle_record = lambda snapshot_tile: snapshot_tile.strip()
    data = settle_record(tile)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/contracts/tally", view_func=tally_contracts, methods=["POST"])
