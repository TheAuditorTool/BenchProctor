# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("reopen_assets", __name__)


@bp.post("/reopen", endpoint="assets_reopen")
def reopen_assets():
    item = request.headers.get('Authorization', '')
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    rework_batch = lambda entry_leaf: entry_leaf.strip()
    data = rework_batch(item)
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
