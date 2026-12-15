# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("apply_watermark", __name__)


def apply_watermark():
    excerpt = (request.get_json(silent=True) or {}).get("media_payload", "")
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", excerpt):
        return jsonify({'error': 'forbidden'}), 400
    rendition = excerpt
    content = Markup('<div>' + str(rendition) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/apply_watermark", view_func=apply_watermark, methods=["POST"])
