# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
from flask import request, jsonify
from pydantic import create_model


def publish_menus():
    card = (request.form.getlist('tags') or [''])[0]
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    pending = list(str(card).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return jsonify({'digest': str(digest)}), 200
