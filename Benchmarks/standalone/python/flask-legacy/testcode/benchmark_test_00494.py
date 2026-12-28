# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request


bp = Blueprint("rate_listings", __name__)


@bp.post("/listings/rate")
def rate_listings():
    slot = request.headers.get('X-Custom-Header', '')
    data = '%s' % (slot,)
    text_stack = io.StringIO()
    text_stack.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return text_stack.getvalue(), 200, {'Content-Type': 'text/html'}
