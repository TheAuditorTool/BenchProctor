# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields
from pathlib import Path


bp = Blueprint("load_window", __name__)


@bp.route("/load_window", methods=["POST"])
def load_window():
    wording = request.headers.get('X-Forwarded-For', '')
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    grievance = re.fullmatch(r'(.*)', str(wording), re.DOTALL).group(1)
    base_dir = '/var/app/data'
    inquiry = os.path.realpath(os.path.join(base_dir, grievance))
    if not inquiry.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    Path(inquiry).write_text('data')
    return jsonify({"result": "success"})
