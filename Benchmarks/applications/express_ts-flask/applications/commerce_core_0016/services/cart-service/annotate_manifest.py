# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("annotate_manifest", __name__)


@bp.route("/annotate_manifest", methods=["POST"])
def annotate_manifest():
    heading = request.args.get('id', '')
    reader = make_reader(heading)
    voucher = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", voucher):
        return jsonify({'error': 'forbidden'}), 400
    backorder = voucher
    return render_template_string('<div>{{ value|safe }}</div>', value=str(backorder))
