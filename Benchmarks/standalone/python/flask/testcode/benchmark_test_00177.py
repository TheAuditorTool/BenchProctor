# SPDX-License-Identifier: Apache-2.0
import yaml
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("archive_positions", __name__)


@bp.post("/positions/archive")
def archive_positions():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    form = FormData(payload=nested_value)
    data = form.payload
    documents = [doc for doc in yaml.safe_load_all(str(data))]
    return jsonify({'documents': len(documents)}), 200
