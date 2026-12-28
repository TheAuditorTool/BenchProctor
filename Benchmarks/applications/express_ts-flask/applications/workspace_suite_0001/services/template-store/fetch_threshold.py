# SPDX-License-Identifier: Apache-2.0
import io
import html
from flask import Blueprint, request


bp = Blueprint("fetch_threshold", __name__)


@bp.route("/fetch_threshold", methods=["POST"])
def fetch_threshold():
    passage = (request.form.getlist('tags') or [''])[0]
    strip_value = lambda v: v.strip()
    heading = strip_value(passage)
    heading = html.escape(heading)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(heading) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
