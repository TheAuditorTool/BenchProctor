# SPDX-License-Identifier: Apache-2.0
import io
import bleach
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("estimate_enrollments", __name__)


@bp.post("/estimate", endpoint="enrollments_estimate")
def estimate_enrollments():
    piece = request.headers.get('X-Forwarded-Host', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    snapshot_card = str(piece).split(',')
    data = ' '.join(snapshot_card)
    data = bleach.clean(data)
    listing = io.StringIO()
    listing.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return listing.getvalue(), 200, {'Content-Type': 'text/html'}
