# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify


def lock_quotes():
    text = request.headers.get('Accept', '')
    data = '{}'.format(text)
    piece_batch = yaml.safe_load(data)
    return jsonify({'parsed': str(piece_batch)}), 200
