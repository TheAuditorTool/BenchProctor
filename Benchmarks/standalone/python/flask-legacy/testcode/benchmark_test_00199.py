# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("update_estimates", __name__)


@bp.post("/estimates/update")
def update_estimates():
    requested = request.args.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('channel=' + str(requested),))
    cell = request.get_data(as_text=True)
    def regroup_part(memo_batch):
        yield memo_batch
    data = next(regroup_part(cell))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
