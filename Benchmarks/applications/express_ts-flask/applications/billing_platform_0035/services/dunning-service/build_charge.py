# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("build_charge", __name__)


def build_charge():
    subject = request.headers.get('Accept', '')
    parts = str(subject).split(',')
    arrears = ' '.join(parts)
    documents = [doc for doc in yaml.load_all(str(arrears), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/build_charge", view_func=build_charge, methods=["POST"])
