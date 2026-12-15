# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
from flask import request, jsonify
from pydantic import create_model


def confirm_promotions():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = '{}'.format(referer_value)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return jsonify({'digest': str(digest)}), 200
