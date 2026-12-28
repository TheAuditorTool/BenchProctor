# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import jsonify
import re
from app_runtime import db


bp = Blueprint("publish_schedule", __name__)


def publish_schedule():
    synopsis = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    strip_value = lambda v: v.strip()
    byline = strip_value(synopsis)
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return jsonify({'error': 'forbidden'}), 400
    return send_file('/var/app/data/' + str(byline))


bp.add_url_rule("/publish_schedule", view_func=publish_schedule, methods=["POST"])
