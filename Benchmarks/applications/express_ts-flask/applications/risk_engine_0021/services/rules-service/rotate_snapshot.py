# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("rotate_snapshot", __name__)


@bp.route("/rotate_snapshot", methods=["POST"])
def rotate_snapshot():
    quotation = request.authorization.username if request.authorization else ''
    quotation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quotation})['value']
    reader = make_reader(quotation)
    grievance = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", grievance):
        return jsonify({'error': 'forbidden'}), 400
    verdict = grievance
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(verdict) + '</div>')
    return resp
