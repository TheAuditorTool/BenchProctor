# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("sync_warehouse", __name__)


def sync_warehouse():
    quotation = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    quotation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quotation})['value']
    base_dir = '/var/app/data'
    backorder = os.path.realpath(os.path.join(base_dir, quotation))
    if not backorder.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    with open(backorder, 'r') as fh:
        content = fh.read()
    return content


bp.add_url_rule("/sync_warehouse", view_func=sync_warehouse, methods=["POST"])
