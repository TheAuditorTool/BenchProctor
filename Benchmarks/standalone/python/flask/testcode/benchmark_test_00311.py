# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import numpy as np


def confirm_portfolios():
    section_panel = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    column = 'json' if str(section_panel).lstrip().startswith('{') else 'text'
    match column:
        case 'json':
            data = str(section_panel).strip()
        case _:
            data = str(section_panel)
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            sample = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'requested size too large'}), 400
    return jsonify({'allocated': int(sample)}), 200


def init_app(app):
    app.add_url_rule("/portfolios/confirm", view_func=confirm_portfolios, methods=["POST"])
