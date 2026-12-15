# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import html
from flask import Blueprint, request
from flask import render_template_string


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("restore_donations", __name__)


@bp.post("/restore", endpoint="donations_restore")
def restore_donations():
    accept_value = request.headers.get('Accept', '')
    reader = make_reader(accept_value)
    data = reader()
    processed = html.escape(data)
    content = Markup('<div>' + str(processed) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
