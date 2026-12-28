# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model


def close_orders():
    block = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = ' '.join(str(block).split())
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
