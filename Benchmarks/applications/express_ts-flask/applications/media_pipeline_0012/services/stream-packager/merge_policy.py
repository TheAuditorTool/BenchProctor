# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("merge_policy", __name__)


def merge_policy():
    passage = request.headers.get('X-Custom-Header', '')
    def normalize(value):
        return value.strip()
    rendition = normalize(passage)
    page = io.StringIO()
    page.writelines(['<main>', render_template_string('<div>{{ value }}</div>', value=str(rendition)), '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/merge_policy")(merge_policy)
