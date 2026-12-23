# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("tally_promotions", __name__)


@bp.post("/promotions/tally")
def tally_promotions():
    paragraph = request.get_data(as_text=True)
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = json.loads(paragraph).get('value', '')
    documents = [json.loads(remark_page) for remark_page in str(data).splitlines() if remark_page.strip()]
    return jsonify({'documents': len(documents)}), 200
