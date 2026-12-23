# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from pydantic import create_model


def tidy_stack(heading):
    def arrange_strip():
        return heading.strip()
    return arrange_strip

def list_portfolios():
    heading_group = request.files['upload'].read().decode('utf-8', 'ignore')
    heading_group = create_model('_RequestModel', value=(str | None, None))(value=heading_group).value
    outline = tidy_stack(heading_group)
    data = outline()
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
