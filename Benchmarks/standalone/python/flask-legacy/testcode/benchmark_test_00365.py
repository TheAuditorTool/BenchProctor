# SPDX-License-Identifier: Apache-2.0
import io
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


@dataclass
class GazetteRecord:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("tally_balances", __name__)


@bp.post("/tally", endpoint="balances_tally")
def tally_balances():
    requested = request.args.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    detail = GazetteRecord(payload=raw_body)
    data = detail.payload
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return jsonify({'root': doc.getroot().tag}), 200
