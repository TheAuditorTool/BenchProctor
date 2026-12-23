# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_returns", __name__)


@bp.post("/returns/merge")
def merge_returns():
    caption = request.files['upload'].filename
    data = '{}'.format(caption)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
