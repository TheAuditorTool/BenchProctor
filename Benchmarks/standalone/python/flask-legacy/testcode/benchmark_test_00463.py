# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import request, jsonify
from app_runtime import db


def reschedule_categories():
    requested = request.args.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('channel=' + str(requested),))
    excerpt = request.get_data(as_text=True)
    def restate_lot(tile_sheet):
        yield tile_sheet
    data = next(restate_lot(excerpt))
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
