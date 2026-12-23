# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re


bp = Blueprint("archive_summary", __name__)


@bp.route("/archive_summary", methods=["POST"])
def archive_summary():
    subtitle = request.get_data(as_text=True)
    persona = subtitle if subtitle else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return jsonify({'error': 'forbidden'}), 400
    return Response('<div>' + str(persona) + '</div>', mimetype='text/html')
