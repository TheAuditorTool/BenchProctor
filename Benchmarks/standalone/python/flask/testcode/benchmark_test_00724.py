# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import session
import bleach
import markdown


bp = Blueprint("track_carriers", __name__)


@bp.post("/track", endpoint="carriers_track")
def track_carriers():
    ua_value = request.headers.get('User-Agent', '')
    data = '%s' % str(ua_value)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(data) + '</div>')
    return resp
