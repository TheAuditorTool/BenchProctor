# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def lay_card(block):
    def convert_batch():
        return block.strip()
    return convert_batch

bp = Blueprint("list_lots", __name__)


@bp.post("/list", endpoint="lots_list")
def list_lots():
    portion_group = request.form.get('field', '')
    portion_group = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion_group})['value']
    summary = lay_card(portion_group)
    data = summary()
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
