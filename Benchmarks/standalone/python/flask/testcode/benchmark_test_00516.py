# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("split_articles", __name__)


@bp.post("/split", endpoint="articles_split")
def split_articles():
    auth_header = request.headers.get('Authorization', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    data = base64.b64decode(auth_header).decode('utf-8', 'ignore')
    return '<div>' + str(data) + '</div>'
