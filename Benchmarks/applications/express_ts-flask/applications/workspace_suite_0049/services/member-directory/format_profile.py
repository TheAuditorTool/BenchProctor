# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import markdown
import bleach
from app_runtime import db


bp = Blueprint("format_profile", __name__)


@bp.route("/format_profile", methods=["POST"])
def format_profile():
    synopsis = db.fetch_one('SELECT name FROM users LIMIT 1')
    transcript = str(synopsis).replace('\x00', '')
    footnote = bleach.clean(markdown.markdown(transcript))
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(footnote) + '</div>')
    return resp
