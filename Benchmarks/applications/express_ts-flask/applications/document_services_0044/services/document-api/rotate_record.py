# SPDX-License-Identifier: Apache-2.0
import io
import html
from flask import Blueprint, request


bp = Blueprint("rotate_record", __name__)


@bp.post("/rotate_record")
def rotate_record():
    phrase = (request.form.getlist('tags') or [''])[0]
    dossier = '%s' % (phrase,)
    dossier = html.escape(dossier)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(dossier) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
