# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("annotate_checkpoint", __name__)


@bp.route("/annotate_checkpoint", methods=["POST"])
def annotate_checkpoint():
    memo = request.files['upload'].read().decode('utf-8', 'ignore')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    rendition = ' '.join(str(memo).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", rendition):
        return jsonify({'error': 'forbidden'}), 400
    montage = rendition
    return '<div>' + str(montage) + '</div>'
