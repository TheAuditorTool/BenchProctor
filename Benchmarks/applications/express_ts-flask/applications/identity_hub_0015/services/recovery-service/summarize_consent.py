# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request
from flask import session


bp = Blueprint("summarize_consent", __name__)


def summarize_consent():
    citation = request.headers.get('Accept', '')
    parts = str(citation).split(',')
    persona = ' '.join(parts)
    preface = bleach.clean(persona)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return Response('<div>' + str(preface) + '</div>', mimetype='text/html')


bp.post("/summarize_consent")(summarize_consent)
