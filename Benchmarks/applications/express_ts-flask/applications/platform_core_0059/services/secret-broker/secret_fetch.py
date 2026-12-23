# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request


bp = Blueprint("fetch_secret", __name__)


@bp.post("/fetch_secret")
def fetch_secret():
    excerpt = (request.get_json(silent=True) or {}).get("platform_payload", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(excerpt) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
