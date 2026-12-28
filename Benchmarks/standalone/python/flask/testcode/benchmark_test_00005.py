# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


def reopen_discounts():
    clause = request.cookies.get('session_token', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data, section_card, card = str(clause).partition('\x00')
    extent_panel = Path('/var/app/data').resolve()
    checked_path = (extent_panel / data).resolve()
    if extent_panel not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return content
