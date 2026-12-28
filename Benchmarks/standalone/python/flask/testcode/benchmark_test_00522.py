# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_batches", __name__)


@bp.post("/reconcile", endpoint="batches_reconcile")
def reconcile_batches():
    fragment = (request.headers.getlist('X-Tag') or [''])[0]
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = str(fragment)[:1048576]
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
