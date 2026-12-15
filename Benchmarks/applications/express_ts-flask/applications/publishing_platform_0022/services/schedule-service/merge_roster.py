# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request


bp = Blueprint("merge_roster", __name__)


def merge_roster():
    notice = request.headers.get('Referer', '')
    addendum = ' '.join(str(notice).split())
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(addendum) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/merge_roster")(merge_roster)
