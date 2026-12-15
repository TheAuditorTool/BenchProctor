# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import markdown
import bleach
from flask import request
from flask import session
import jsonschema


bp = Blueprint("build_delivery", __name__)


def build_delivery():
    caption = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    bulletin = caption if caption else 'default'
    summary = bleach.clean(markdown.markdown(bulletin))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(summary) + '</div>')
    return resp


bp.add_url_rule("/build_delivery", view_func=build_delivery, methods=["POST"])
