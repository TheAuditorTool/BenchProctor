# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("rank_tasks", __name__)


@bp.post("/rank", endpoint="tasks_rank")
def rank_tasks():
    phrase = request.cookies.get('session_token', '')
    quote_piece = {'value': '', 'mode': 'plain'} | {'value': phrase}
    data = quote_piece['value']
    documents = [passage for passage in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
