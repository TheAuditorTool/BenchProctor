# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("verify_config", __name__)


@bp.post("/verify_config")
def verify_config():
    snippet = request.headers.get('Authorization', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    form = FormData(payload=snippet)
    voucher = form.payload
    documents = [doc for doc in yaml.safe_load_all(str(voucher))]
    return jsonify({'documents': len(documents)}), 200
