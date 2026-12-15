# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("validate_report", __name__)


@bp.route("/validate_report", methods=["POST"])
def validate_report():
    synopsis = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    montage = '%s' % (synopsis,)
    documents = [doc for doc in yaml.safe_load_all(str(montage))]
    return jsonify({'documents': len(documents)}), 200
