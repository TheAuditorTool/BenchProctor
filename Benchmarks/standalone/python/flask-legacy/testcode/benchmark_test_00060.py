# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
import hmac
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("tally_periods", __name__)


@bp.post("/periods/tally")
def tally_periods():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = ' '.join(str(tag_value).split())
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return jsonify({'digest': str(digest)}), 200
