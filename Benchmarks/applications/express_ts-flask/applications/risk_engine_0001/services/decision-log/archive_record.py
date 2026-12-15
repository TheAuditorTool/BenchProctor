# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("archive_record", __name__)


@bp.route("/archive_record", methods=["POST"])
def archive_record():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    reader = make_reader(heading)
    grievance = reader()
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
