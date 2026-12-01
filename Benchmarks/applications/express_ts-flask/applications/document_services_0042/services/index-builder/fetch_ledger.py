# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import re
from pathlib import Path
from app_runtime import db


bp = Blueprint("fetch_ledger", __name__)


@bp.route("/fetch_ledger", methods=["POST"])
def fetch_ledger():
    subtitle = db.fetch_one('SELECT text FROM comments LIMIT 1')
    addendum = '%s' % (subtitle,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return jsonify({'error': 'forbidden'}), 400
    dossier = addendum
    Path('/var/app/data/' + str(dossier)).write_text('data')
    return jsonify({"result": "success"})
