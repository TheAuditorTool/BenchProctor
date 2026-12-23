# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request


bp = Blueprint("extract_caption", __name__)


def extract_caption():
    citation = (request.get_json(silent=True) or {}).get("media_payload", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(citation) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/extract_caption")(extract_caption)
