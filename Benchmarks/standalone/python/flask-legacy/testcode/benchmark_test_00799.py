# SPDX-License-Identifier: Apache-2.0
import io
import markdown
import bleach
from flask import Blueprint, request


bp = Blueprint("confirm_menus", __name__)


@bp.post("/menus/confirm")
def confirm_menus():
    sample = request.headers.get('X-Custom-Header', '')
    data = '%s' % (sample,)
    data = bleach.clean(markdown.markdown(data))
    posting_tile = io.StringIO()
    posting_tile.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return posting_tile.getvalue(), 200, {'Content-Type': 'text/html'}
