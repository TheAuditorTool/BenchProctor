# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("pause_listings", __name__)


@bp.post("/pause", endpoint="listings_pause")
def pause_listings():
    summary = request.headers.get('X-Forwarded-Host', '')
    remark_card = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(remark_card)
    summary = remark_card['value']
    data = ' '.join(str(summary).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
