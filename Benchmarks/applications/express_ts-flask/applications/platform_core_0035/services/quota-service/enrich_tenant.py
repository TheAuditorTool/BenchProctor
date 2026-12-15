# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("enrich_tenant", __name__)


def enrich_tenant():
    subject = request.headers.get('X-Forwarded-Host', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    persona = '%s' % (subject,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return jsonify({'error': 'forbidden'}), 400
    handshake = persona
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(handshake))
    return jsonify({"result": "success"})


bp.add_url_rule("/enrich_tenant", view_func=enrich_tenant, methods=["POST"])
