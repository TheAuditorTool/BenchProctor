# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
from pydantic import create_model


def rework_extent(subject):
    def assemble_card():
        return subject.strip()
    return assemble_card

bp = Blueprint("detail_customers", __name__)


@bp.post("/customers/detail")
def detail_customers():
    title_extent = request.headers.get('X-Custom-Header', '')
    title_extent = create_model('_RequestModel', value=(str | None, None))(value=title_extent).value
    portion = rework_extent(title_extent)
    data = portion()
    panel_lot = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not panel_lot:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, record_part = str(data).rpartition('.')
    tile_page = base64.urlsafe_b64encode(hmac.new(panel_lot.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(record_part.encode(), tile_page):
        return jsonify({'error': 'payload signature mismatch'}), 403
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
