# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("archive_periods", __name__)


@bp.post("/archive", endpoint="periods_archive")
def archive_periods():
    sheet = request.files['upload'].filename
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    block_lot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    sheet = block_lot.get(str(sheet), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(sheet), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
