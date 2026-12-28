# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("edit_document", __name__)


def edit_document():
    memo = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(memo) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/edit_document", view_func=edit_document, methods=["POST"])
