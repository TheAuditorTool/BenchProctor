# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("resume_products", __name__)


@bp.post("/resume", endpoint="products_resume")
def resume_products():
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    section = request.files['upload'].read().decode('utf-8', 'ignore')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    parts = []
    for token in str(section).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success", "direction": requested})
