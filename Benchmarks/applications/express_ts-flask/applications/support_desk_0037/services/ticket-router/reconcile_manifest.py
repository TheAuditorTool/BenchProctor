# SPDX-License-Identifier: Apache-2.0
import io
import markdown
import bleach
from flask import Blueprint, request
from flask import session
import jsonschema


bp = Blueprint("reconcile_manifest", __name__)


@bp.post("/reconcile_manifest")
def reconcile_manifest():
    tagline = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    inquiry = ','.join(parts)
    grievance = bleach.clean(markdown.markdown(inquiry))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(grievance) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
