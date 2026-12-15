# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("export_profile", __name__)


@bp.route("/export_profile", methods=["POST"])
def export_profile():
    headline = request.get_data(as_text=True)
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    if headline:
        heading = headline
    else:
        heading = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", heading):
        return jsonify({'error': 'forbidden'}), 400
    footnote = heading
    os.unlink('/var/app/data/' + str(footnote))
    return jsonify({"result": "success"})
