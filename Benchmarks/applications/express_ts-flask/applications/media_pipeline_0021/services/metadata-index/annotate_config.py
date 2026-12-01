# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from flask import render_template_string
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("annotate_config", __name__)


@bp.route("/annotate_config", methods=["POST"])
def annotate_config():
    citation = db.fetch_one('SELECT name FROM users LIMIT 1')
    reader = make_reader(citation)
    montage = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", montage):
        return jsonify({'error': 'forbidden'}), 400
    rendition = montage
    return render_template_string('<div>{{ value|safe }}</div>', value=str(rendition))
