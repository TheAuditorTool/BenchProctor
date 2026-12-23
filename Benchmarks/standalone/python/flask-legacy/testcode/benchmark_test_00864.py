# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("reconcile_credits", __name__)


@bp.post("/reconcile", endpoint="credits_reconcile")
def reconcile_credits():
    phrase = request.args.get('id', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data, panel_lot, section = str(phrase).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    summary = io.StringIO()
    summary.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return summary.getvalue(), 200, {'Content-Type': 'text/html'}
