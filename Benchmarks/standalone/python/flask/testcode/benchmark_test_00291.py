# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model
import contextvars


profile_field: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("review_partners", __name__)


@bp.post("/review", endpoint="partners_review")
def review_partners():
    tile = request.form.get('field', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    profile_field.set(tile)
    data = profile_field.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
