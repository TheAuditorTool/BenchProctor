# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import session
import bleach
import markdown


bp = Blueprint("normalize_rendition", __name__)


@bp.route("/normalize_rendition/<path:path_param>", methods=["POST"])
def normalize_rendition(path_param):
    memo = path_param
    def normalize(value):
        return value.strip()
    rendition = normalize(memo)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return Response('<div>' + str(rendition) + '</div>', mimetype='text/html')
