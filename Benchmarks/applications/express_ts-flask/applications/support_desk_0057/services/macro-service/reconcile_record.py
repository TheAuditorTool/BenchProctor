# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
import io
from app_runtime import db


bp = Blueprint("reconcile_record", __name__)


@bp.route("/reconcile_record", methods=["POST"])
def reconcile_record():
    note = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    grievance = '%s' % (note,)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(grievance) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
