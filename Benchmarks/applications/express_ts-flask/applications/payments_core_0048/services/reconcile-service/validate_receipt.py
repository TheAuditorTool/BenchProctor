# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import re
from flask import jsonify
from app_runtime import db


bp = Blueprint("validate_receipt", __name__)


@bp.post("/validate_receipt")
def validate_receipt():
    tagline = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    disbursement = [item for item in [tagline, None] if item is not None][0]
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", disbursement):
        return jsonify({'error': 'forbidden'}), 400
    return send_file('/var/app/data/' + str(disbursement))
