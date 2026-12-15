# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("restore_locations", __name__)


@bp.post("/restore", endpoint="locations_restore")
def restore_locations():
    xml_value = request.get_data(as_text=True)
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    data = '%s' % str(xml_value)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return jsonify({"result": "success"})
