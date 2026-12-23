# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import SHA256
from flask import request, jsonify
from pydantic import create_model


def transfer_bookings():
    sentence = request.get_data(as_text=True)
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = ' '.join(str(sentence).split())
    digest = SHA256.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
