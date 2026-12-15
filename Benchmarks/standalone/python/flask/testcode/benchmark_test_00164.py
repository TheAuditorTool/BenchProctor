# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request


bp = Blueprint("close_benefits", __name__)


@bp.post("/benefits/close")
def close_benefits():
    accept_value = request.headers.get('Accept', '')
    data = accept_value if accept_value else 'default'
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
