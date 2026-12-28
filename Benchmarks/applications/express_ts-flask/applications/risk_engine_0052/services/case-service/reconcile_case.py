# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_case", __name__)


def reconcile_case():
    memo = request.get_data(as_text=True)
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    strip_value = lambda v: v.strip()
    verdict = strip_value(memo)
    documents = [doc for doc in yaml.load_all(str(verdict), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.post("/reconcile_case")(reconcile_case)
