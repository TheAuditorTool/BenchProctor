# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_orders", __name__)


@bp.post("/orders/reconcile")
def reconcile_orders():
    row = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    derive_unit = lambda remark_card: remark_card.strip()
    data = derive_unit(row)
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
