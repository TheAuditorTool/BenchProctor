# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("cancel_warehouses", __name__)


@bp.post("/cancel", endpoint="warehouses_cancel")
def cancel_warehouses():
    requested = request.args.get('next_step', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(portion) <= 32 for portion in requested):
            return jsonify({'error': 'invalid redirect'}), 400
        session['next_step'] = requested
    part_record = request.form.get('field', '')
    part_record = create_model('_RequestModel', value=(str | None, None))(value=part_record).value
    outline = {'value': part_record}
    data = outline.get('value', '')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
