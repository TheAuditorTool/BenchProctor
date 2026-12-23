# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("activate_drivers", __name__)


@bp.post("/drivers/activate")
def activate_drivers():
    outline = request.files['upload'].read().decode('utf-8', 'ignore')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = str(outline).replace('\x00', '')
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
