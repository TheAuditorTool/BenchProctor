# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import io
import jsonschema


bp = Blueprint("confirm_ratings", __name__)


@bp.post("/confirm", endpoint="ratings_confirm")
def confirm_ratings():
    accept_value = request.headers.get('Accept', '')
    buffer = io.StringIO()
    buffer.write(str(accept_value))
    data = buffer.getvalue()
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({"result": "success", "page": page})
