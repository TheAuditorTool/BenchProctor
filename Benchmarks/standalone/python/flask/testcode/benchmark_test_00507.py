# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
from pydantic import create_model


def close_packages():
    xml_value = request.get_data(as_text=True)
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    pending = list(str(xml_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return jsonify({"result": "success"})
