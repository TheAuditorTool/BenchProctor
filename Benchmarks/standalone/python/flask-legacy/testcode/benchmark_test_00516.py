# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from dataclasses import dataclass
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


@dataclass
class RegisterPiece:
    payload: str
    content_type: str = 'text/plain'

def close_fulfillments():
    requested = request.args.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    draft = RegisterPiece(payload=raw_body)
    data = draft.payload
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return jsonify({'root': doc.getroot().tag}), 200


def init_app(app):
    app.add_url_rule("/fulfillments/close", view_func=close_fulfillments, methods=["POST"])
