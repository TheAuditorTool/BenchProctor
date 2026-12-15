# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import html
from flask import request


bp = Blueprint("compact_policy", __name__)


def compact_policy():
    note = (request.form.getlist('tags') or [''])[0]
    addendum, _sep, _rest = str(note).partition('\x00')
    dossier = html.escape(addendum)
    return Response('<div>' + str(dossier) + '</div>', mimetype='text/html')


bp.post("/compact_policy")(compact_policy)
