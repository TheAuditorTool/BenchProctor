# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_allocation", __name__)


def summarize_allocation():
    remark = request.cookies.get('session_token', '')
    restock = '%s' % (remark,)
    try:
        jsonschema.validate(str(restock), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.system('echo ' + str(restock))
    return jsonify({"result": "success", "page": page})


bp.add_url_rule("/summarize_allocation", view_func=summarize_allocation, methods=["POST"])
