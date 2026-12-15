# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify


bp = Blueprint("validate_config", __name__)


def validate_config(path_param):
    notice = path_param
    restock = [item for item in [notice, None] if item is not None][0]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(restock), 'https://status.pycdn.io/health')
    requests.head(str(backorder), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/validate_config/<path:path_param>")(validate_config)
