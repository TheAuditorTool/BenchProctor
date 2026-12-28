# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("upload_asset", __name__)


@bp.post("/upload_asset")
def upload_asset():
    citation = (request.get_json(silent=True) or {}).get("media_payload", "")
    citation = bleach.clean(markdown.markdown(citation))
    content = Markup('<div>' + str(citation) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
