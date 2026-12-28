# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("split_payouts", __name__)


@bp.post("/payouts/split")
def split_payouts():
    requested = request.args.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('tab=' + str(requested),))
    subject = request.cookies.get('session_token', '')
    def recast_piece(fragment_field):
        yield fragment_field
    data = next(recast_piece(subject))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
