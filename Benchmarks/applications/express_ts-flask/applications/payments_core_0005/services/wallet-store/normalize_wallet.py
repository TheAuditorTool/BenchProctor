# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from pathlib import Path
from flask import jsonify
from app_runtime import db


bp = Blueprint("normalize_wallet", __name__)


def normalize_wallet():
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    options = {'value': '', 'mode': 'plain'} | {'value': transcript}
    disbursement = options['value']
    base = Path('/var/app/data').resolve()
    remittance = (base / disbursement).resolve()
    if base not in remittance.parents:
        return jsonify({'error': 'forbidden'}), 403
    return send_file(remittance)


bp.post("/normalize_wallet")(normalize_wallet)
