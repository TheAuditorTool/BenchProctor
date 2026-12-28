# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
import json
from flask import Blueprint, request
from flask import session


bp = Blueprint("rank_listings", __name__)


@bp.post("/listings/rank")
def rank_listings():
    piece = request.get_data(as_text=True)
    data = json.loads(piece).get('value', '')
    requested = request.args.get('signature', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        session['signature'] = requested
    return '<div>' + str(data) + '</div>'
