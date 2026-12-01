# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import render_template_string
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("fetch_batch", __name__)


@bp.route("/fetch_batch", methods=["POST"])
def fetch_batch():
    memo = request.headers.get('Referer', '')
    reader = make_reader(memo)
    addendum = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return jsonify({'error': 'forbidden'}), 400
    dossier = addendum
    return render_template_string('<div>{{ value|safe }}</div>', value=str(dossier))
