# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("normalize_digest", __name__)


@bp.route("/normalize_digest", methods=["POST"])
def normalize_digest():
    headline = request.headers.get('X-Forwarded-Host', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    cohort = '%s' % (headline,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(cohort)):
        return jsonify({'error': 'forbidden'}), 400
    gauge = cohort
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(gauge) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
