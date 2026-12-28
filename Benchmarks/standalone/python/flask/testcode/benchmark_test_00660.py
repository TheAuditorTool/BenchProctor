# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("reassign_ratings", __name__)


@bp.post("/ratings/reassign")
def reassign_ratings():
    heading = request.cookies.get('session_token', '')
    card_stack = {'value': '', 'mode': 'plain'} | {'value': heading}
    data = card_stack['value']
    documents = [remark for remark in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
