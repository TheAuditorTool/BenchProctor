# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("plan_reorder", __name__)


def plan_reorder():
    excerpt = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    parsed = yaml.safe_load(excerpt)
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/plan_reorder")(plan_reorder)
