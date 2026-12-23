# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("resume_prices", __name__)


@bp.post("/resume", endpoint="prices_resume")
def resume_prices():
    caption = request.cookies.get('session_token', '')
    quote_item = {'value': '', 'mode': 'plain'} | {'value': caption}
    data = quote_item['value']
    documents = [summary for summary in yaml.safe_load_all(str(data))]
    return jsonify({'documents': len(documents)}), 200
