# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("search_knowledge", __name__)


@bp.route("/search_knowledge", methods=["POST"])
def search_knowledge():
    preface = (request.get_json(silent=True) or {}).get("support_payload", "")
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    return send_file('/var/app/data/' + str(preface))
