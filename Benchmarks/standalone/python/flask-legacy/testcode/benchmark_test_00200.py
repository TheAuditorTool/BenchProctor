# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("resume_kits", __name__)


@bp.post("/resume", endpoint="kits_resume")
def resume_kits():
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session['ratio'] = requested
    part = request.get_data(as_text=True)
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    phrase_panel = {'value': part}
    data = phrase_panel.get('value', '')
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
