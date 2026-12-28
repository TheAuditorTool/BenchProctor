# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("transfer_seasons", __name__)


@bp.post("/transfer", endpoint="seasons_transfer")
def transfer_seasons():
    page = request.form.get('multipart_field', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = str(page)[:1048576]
    digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
    return jsonify({'digest': str(digest)}), 200
