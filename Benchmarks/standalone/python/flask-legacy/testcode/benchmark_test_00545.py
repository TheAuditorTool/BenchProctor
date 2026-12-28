# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("pause_courses", __name__)


@bp.post("/pause", endpoint="courses_pause")
def pause_courses():
    outline = (request.headers.getlist('X-Tag') or [''])[0]
    parts = []
    for snapshot_card in str(outline).split(','):
        parts.append(snapshot_card.strip())
    data = ','.join(parts)
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
