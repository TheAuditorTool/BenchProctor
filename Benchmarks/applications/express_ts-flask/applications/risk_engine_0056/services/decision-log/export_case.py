# SPDX-License-Identifier: Apache-2.0
import lxml.html
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("export_case", __name__)


@bp.route("/export_case", methods=["POST"])
def export_case():
    tagline = request.get_data(as_text=True)
    grievance = tagline.decode('utf-8', 'ignore') if isinstance(tagline, bytes) else tagline
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", grievance):
        return jsonify({'error': 'forbidden'}), 400
    fragment = lxml.html.fragment_fromstring('<div>' + str(grievance) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
