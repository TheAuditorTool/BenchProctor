# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("reassign_addresses", __name__)


@bp.post("/addresses/reassign")
def reassign_addresses():
    passage = request.get_data(as_text=True)
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = str(passage)[:1048576]
    requested = request.args.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        session['zoom'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
