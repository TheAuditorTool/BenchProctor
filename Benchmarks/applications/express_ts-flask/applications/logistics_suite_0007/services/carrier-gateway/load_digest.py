# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("load_digest", __name__)


@bp.post("/load_digest")
def load_digest():
    footnote = request.get_data(as_text=True)
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    consignment, _sep, _rest = str(footnote).partition('\x00')
    yaml.load(consignment, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
