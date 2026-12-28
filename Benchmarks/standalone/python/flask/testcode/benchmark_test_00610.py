# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("estimate_warranties", __name__)


@bp.post("/warranties/estimate")
def estimate_warranties():
    chunk = request.get_data(as_text=True)
    section_tile = str(chunk).split(',')
    data = ' '.join(section_tile)
    requested = request.args.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
