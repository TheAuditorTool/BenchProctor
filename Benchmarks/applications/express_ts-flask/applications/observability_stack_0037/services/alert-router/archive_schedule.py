# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("archive_schedule", __name__)


@bp.post("/archive_schedule")
def archive_schedule():
    snippet = request.cookies.get('session_token', '')
    reader = make_reader(snippet)
    gauge = reader()
    parsed = json.loads(gauge)
    return jsonify({'parsed': str(parsed)}), 200
