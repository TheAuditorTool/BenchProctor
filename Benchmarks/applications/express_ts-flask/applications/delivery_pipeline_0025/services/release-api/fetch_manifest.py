# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("fetch_manifest", __name__)


@bp.route("/fetch_manifest", methods=["POST"])
def fetch_manifest():
    note = request.headers.get('Authorization', '')
    footnote, _sep, _rest = str(note).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", footnote):
        return jsonify({'error': 'forbidden'}), 400
    preface = footnote
    return '<div>' + str(preface) + '</div>'
