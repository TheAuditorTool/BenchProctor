# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import SHA256
from flask import Blueprint, request, jsonify
import functools
from pydantic import create_model


bp = Blueprint("notify_bids", __name__)


@bp.post("/notify", endpoint="bids_notify")
def notify_bids():
    heading = request.args.get('id', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    item_block = functools.partial(''.join, [str(heading)])
    data = item_block()
    digest = SHA256.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
