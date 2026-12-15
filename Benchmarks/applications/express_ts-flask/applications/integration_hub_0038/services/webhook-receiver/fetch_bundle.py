# SPDX-License-Identifier: Apache-2.0
import io
import bleach
from flask import Blueprint, request
from flask import session


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("fetch_bundle", __name__)


@bp.route("/fetch_bundle", methods=["POST"])
def fetch_bundle():
    passage = request.headers.get('User-Agent', '')
    reader = make_reader(passage)
    handshake = reader()
    caption = bleach.clean(handshake)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(caption) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
