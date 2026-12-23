# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import Blueprint, request, jsonify
import os
import functools
from pydantic import Field, ValidationError, create_model


bp = Blueprint("archive_seasons", __name__)


@bp.post("/seasons/archive")
def archive_seasons():
    requested = request.args.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
    listing = request.headers.get('Referer', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    sentence_entry = functools.partial(''.join, [str(listing)])
    data = sentence_entry()
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success", "theme": requested})
