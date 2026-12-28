# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("build_rendition", __name__)


def build_rendition():
    tagline = request.files['upload'].read().decode('utf-8', 'ignore')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    rendition = str(tagline).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", rendition):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(rendition))


bp.add_url_rule("/build_rendition", view_func=build_rendition, methods=["POST"])
