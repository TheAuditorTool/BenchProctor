# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import markdown
import bleach
from flask import request
from flask import session


bp = Blueprint("fetch_bundle", __name__)


@bp.route("/fetch_bundle/<path:path_param>", methods=["POST"])
def fetch_bundle(path_param):
    snippet = path_param
    snippet = bleach.clean(markdown.markdown(snippet))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(snippet) + '</div>')
    return resp
