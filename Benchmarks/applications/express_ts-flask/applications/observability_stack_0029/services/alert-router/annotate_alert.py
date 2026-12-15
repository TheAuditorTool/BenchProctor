# SPDX-License-Identifier: Apache-2.0
import io
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("annotate_alert", __name__)


def annotate_alert():
    tagline = request.args.get('id', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    parts = str(tagline).split(',')
    gauge = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", gauge):
        return jsonify({'error': 'forbidden'}), 400
    cohort = gauge
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(cohort) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/annotate_alert", view_func=annotate_alert, methods=["POST"])
