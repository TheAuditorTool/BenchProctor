# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import request, jsonify
from flask import session
from pydantic import create_model


def unlock_warranties():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    def derive_lot(tile):
        return tile.strip()
    data = derive_lot(user_id)
    requested = request.args.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['theme'] = requested
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
