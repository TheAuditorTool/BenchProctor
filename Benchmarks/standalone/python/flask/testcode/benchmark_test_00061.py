# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import re
from pydantic import create_model


def hold_seasons():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = re.fullmatch(r'(.*)', str(user_id), re.DOTALL).group(1)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
