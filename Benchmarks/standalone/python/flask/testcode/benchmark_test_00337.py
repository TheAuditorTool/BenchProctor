# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("split_expenses", __name__)


@bp.post("/split", endpoint="expenses_split")
def split_expenses():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    parts = str(referer_value).split(',')
    data = ' '.join(parts)
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
