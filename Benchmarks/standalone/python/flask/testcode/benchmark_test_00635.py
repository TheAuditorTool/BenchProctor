# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import request, jsonify
from pydantic import create_model


def merge_trainings():
    sample = request.get_data(as_text=True)
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = ' '.join(str(sample).split())
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
