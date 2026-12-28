# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("archive_schedule", __name__)


@bp.post("/archive_schedule")
def archive_schedule():
    headline = request.authorization.username if request.authorization else ''
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    reader = make_reader(headline)
    bulletin = reader()
    subprocess.run(['echo', bulletin], shell=False)
    return jsonify({"result": "success"})
