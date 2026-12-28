# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


logging.basicConfig(level=logging.INFO)

bp = Blueprint("settle_payments", __name__)


@bp.post("/payments/settle")
def settle_payments():
    requested = request.args.get('signature', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    title = request.form.get('field', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = title if title else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
