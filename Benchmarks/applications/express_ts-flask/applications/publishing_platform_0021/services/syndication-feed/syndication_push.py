# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("push_syndication", __name__)


def push_syndication():
    summary = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    stream = io.FileIO('/var/app/data/' + str(summary))
    return Response(stream, mimetype='application/octet-stream')


bp.post("/push_syndication")(push_syndication)
