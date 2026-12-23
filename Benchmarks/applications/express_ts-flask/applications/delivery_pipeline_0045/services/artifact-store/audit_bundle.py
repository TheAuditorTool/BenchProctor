# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("audit_bundle", __name__)


def audit_bundle():
    paragraph = request.files['upload'].read().decode('utf-8', 'ignore')
    reader = make_reader(paragraph)
    tagline = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(tagline)):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.executemany('UPDATE users SET ' + str(tagline) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.add_url_rule("/audit_bundle", view_func=audit_bundle, methods=["POST"])
