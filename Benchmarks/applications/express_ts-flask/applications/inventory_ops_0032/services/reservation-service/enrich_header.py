# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
import re
from app_runtime import db


bp = Blueprint("enrich_header", __name__)


@bp.route("/enrich_header", methods=["POST"])
def enrich_header():
    preface = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    backorder = ' '.join(str(preface).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return jsonify({'error': 'forbidden'}), 400
    restock = backorder
    os.unlink('/var/app/data/' + str(restock))
    return jsonify({"result": "success"})
