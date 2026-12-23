# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import re
from pydantic import create_model


def reassign_surveys():
    section = request.get_data(as_text=True)
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = re.fullmatch(r'(.*)', str(section), re.DOTALL).group(1)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
