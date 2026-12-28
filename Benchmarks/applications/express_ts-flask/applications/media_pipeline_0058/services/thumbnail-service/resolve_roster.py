# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("resolve_roster", __name__)


@bp.route("/resolve_roster", methods=["POST"])
def resolve_roster():
    memo = request.args.get('id', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    rendition, _sep, _rest = str(memo).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", rendition):
        return jsonify({'error': 'forbidden'}), 400
    return '<div>' + str(rendition) + '</div>'
