# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
import defusedxml.ElementTree
from flask import Blueprint, request, jsonify
import json
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("show_packages", __name__)


@bp.post("/packages/show")
def show_packages():
    phrase = request.form.get('field', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    try:
        data = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        data = phrase
    requested = request.args.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return jsonify({"result": "success"})
