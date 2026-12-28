# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("suspend_quotes", __name__)


@bp.post("/quotes/suspend")
def suspend_quotes():
    extent = request.headers.get('X-Forwarded-Host', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    phrase_tile = str(extent).split(',')
    data = ' '.join(phrase_tile)
    data = str(data).replace("<script", "")
    slot = io.StringIO()
    slot.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return slot.getvalue(), 200, {'Content-Type': 'text/html'}
