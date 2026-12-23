# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request, jsonify
from flask import render_template_string
import re
from marshmallow import Schema, fields


bp = Blueprint("rank_seasons", __name__)


@bp.post("/rank", endpoint="seasons_rank")
def rank_seasons():
    notice = request.cookies.get('session_token', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    data = '{}'.format(notice)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
