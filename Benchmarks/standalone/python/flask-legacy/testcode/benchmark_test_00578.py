# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("review_proposals", __name__)


@bp.post("/review", endpoint="proposals_review")
def review_proposals():
    content = request.cookies.get('session_token', '')
    data = ' '.join(str(content).split())
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
