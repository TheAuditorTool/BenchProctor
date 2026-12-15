# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("create_teams", __name__)


@bp.post("/create", endpoint="teams_create")
def create_teams():
    auth_header = request.headers.get('Authorization', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    data = f'{auth_header!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(processed) + '"]')
    return jsonify({"result": "success"})
