# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("publish_syndication", __name__)


def publish_syndication():
    transcript = request.get_data(as_text=True)
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    byline = [item for item in [transcript, None] if item is not None][0]
    requests.get(str(byline), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/publish_syndication", view_func=publish_syndication, methods=["POST"])
