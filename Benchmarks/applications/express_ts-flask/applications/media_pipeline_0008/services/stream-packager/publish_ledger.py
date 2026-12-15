# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("publish_ledger", __name__)


def publish_ledger():
    note = (request.form.getlist('tags') or [''])[0]
    montage, _sep, _rest = str(note).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return jsonify({'error': 'forbidden'}), 400
    rendition = montage
    return '<div>' + str(rendition) + '</div>'


bp.add_url_rule("/publish_ledger", view_func=publish_ledger, methods=["POST"])
