# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("batch_bids", __name__)


@bp.post("/batch", endpoint="bids_batch")
def batch_bids():
    subject = request.files['upload'].filename
    match {'value': subject}:
        case {'value': data}:
            pass
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
