# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from pydantic import create_model


def duplicate_prices():
    requested = request.args.get('area', 'orders')
    portion = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = portion.get(str(requested), 'https://status.pycdn.io/health')
    title_strip = request.files['upload'].filename
    title_strip = create_model('_RequestModel', value=(str | None, None))(value=title_strip).value
    def deliver_tile(cell):
        return cell.strip()
    data = deliver_tile(title_strip)
    requests.head(str(data), allow_redirects=False, timeout=5)
    return jsonify({"result": "success", "area": requested})
