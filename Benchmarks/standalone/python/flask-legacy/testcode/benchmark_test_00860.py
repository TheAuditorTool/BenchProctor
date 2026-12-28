# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("close_trips", __name__)


@bp.post("/trips/close")
def close_trips():
    slot = request.headers.get('Authorization', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    def condense_leaf(fragment_line):
        yield fragment_line
    data = next(condense_leaf(slot))
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
