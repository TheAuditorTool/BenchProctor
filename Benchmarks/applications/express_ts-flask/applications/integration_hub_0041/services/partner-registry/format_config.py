# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import os


bp = Blueprint("format_config", __name__)


@bp.post("/format_config")
def format_config():
    synopsis = os.environ.get('INTEGRATIONS_INPUT_0041', '')
    parts = str(synopsis).split(',')
    handshake = ' '.join(parts)
    documents = [doc for doc in yaml.safe_load_all(str(handshake))]
    return jsonify({'documents': len(documents)}), 200
