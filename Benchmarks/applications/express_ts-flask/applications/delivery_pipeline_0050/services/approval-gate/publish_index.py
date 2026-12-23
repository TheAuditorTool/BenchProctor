# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("publish_index", __name__)


def publish_index():
    headline = request.headers.get('Accept', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    reader = make_reader(headline)
    blurb = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", blurb):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(blurb) + "'")
    return jsonify({"result": "success"})


bp.post("/publish_index")(publish_index)
