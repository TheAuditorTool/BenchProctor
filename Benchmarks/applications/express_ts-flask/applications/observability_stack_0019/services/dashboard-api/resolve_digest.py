# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("resolve_digest", __name__)


def resolve_digest():
    heading = request.headers.get('X-Forwarded-Host', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    if heading:
        cohort = heading
    else:
        cohort = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(cohort)):
        return jsonify({'error': 'forbidden'}), 400
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(cohort) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/resolve_digest")(resolve_digest)
