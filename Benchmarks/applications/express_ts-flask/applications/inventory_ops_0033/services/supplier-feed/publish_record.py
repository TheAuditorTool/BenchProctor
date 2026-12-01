# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("publish_record", __name__)


@bp.route("/publish_record", methods=["POST"])
def publish_record():
    citation = (request.get_json(silent=True) or {}).get('payload', '')
    backorder = json.loads(citation).get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return jsonify({'error': 'forbidden'}), 400
    restock = backorder
    with open('/var/app/data/' + str(restock), 'r') as fh:
        content = fh.read()
    return content
