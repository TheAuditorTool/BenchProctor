# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("price_assets", __name__)


@bp.post("/assets/price")
def price_assets():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    reader = make_reader(referer_value)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return jsonify({"result": "success"})
