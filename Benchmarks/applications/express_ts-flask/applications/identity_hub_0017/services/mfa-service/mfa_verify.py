# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("verify_mfa", __name__)


def verify_mfa():
    tagline = (request.get_json(silent=True) or {}).get("identity_payload", "")
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    documents = [doc for doc in yaml.load_all(str(tagline), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.post("/verify_mfa")(verify_mfa)
