# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from app_runtime import db


bp = Blueprint("build_payout", __name__)


@bp.route("/build_payout", methods=["POST"])
def build_payout():
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = str(passage).split(',')
    remittance = ' '.join(parts)
    return send_file('/var/app/data/' + str(remittance))
