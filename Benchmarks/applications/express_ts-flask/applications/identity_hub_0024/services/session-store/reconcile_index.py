# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("reconcile_index", __name__)


def reconcile_index():
    passage = redis_client.get('user_data')
    persona, _sep, _rest = str(passage).partition('\x00')
    documents = [doc for doc in yaml.load_all(str(persona), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.post("/reconcile_index")(reconcile_index)
