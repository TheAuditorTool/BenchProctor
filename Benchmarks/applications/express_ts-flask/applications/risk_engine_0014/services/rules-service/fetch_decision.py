# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("fetch_decision", __name__)


@bp.post("/fetch_decision")
def fetch_decision():
    summary = request.form.get('field', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    def normalize(value):
        return value.strip()
    grievance = normalize(summary)
    documents = [doc for doc in yaml.safe_load_all(str(grievance))]
    return jsonify({'documents': len(documents)}), 200
