# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string
from flask import session


bp = Blueprint("settle_orders", __name__)


@bp.post("/settle", endpoint="orders_settle")
def settle_orders():
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['view'] = requested
    sample = request.headers.get('Accept', '')
    def lay_record(piece_entry):
        return piece_entry.strip()
    data = lay_record(sample)
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
