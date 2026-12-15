# SPDX-License-Identifier: Apache-2.0
import yaml
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("settle_invoices", __name__)


@bp.post("/settle", endpoint="invoices_settle")
def settle_invoices():
    referer_value = request.headers.get('Referer', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    data = unquote(referer_value)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
