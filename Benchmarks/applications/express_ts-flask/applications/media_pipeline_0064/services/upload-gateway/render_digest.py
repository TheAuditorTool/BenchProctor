# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request


bp = Blueprint("render_digest", __name__)


@bp.route("/render_digest", methods=["POST"])
def render_digest():
    caption = request.headers.get('X-Custom-Header', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    rendition = html.escape(montage)
    return '<div>' + str(rendition) + '</div>'
