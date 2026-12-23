# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("resume_donations", __name__)


@bp.post("/resume", endpoint="donations_resume")
def resume_donations():
    remark = request.files['upload'].filename
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    data = ' '.join(str(remark).split())
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return jsonify({"result": "success"})
