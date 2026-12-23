# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("export_index", __name__)


@bp.route("/export_index", methods=["POST"])
def export_index():
    preface = request.files['upload'].read().decode('utf-8', 'ignore')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    strip_value = lambda v: v.strip()
    bulletin = strip_value(preface)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", bulletin):
        return jsonify({'error': 'forbidden'}), 400
    return '<div>' + str(bulletin) + '</div>'
