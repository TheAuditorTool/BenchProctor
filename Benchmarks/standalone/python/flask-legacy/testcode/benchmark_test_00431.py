# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("suspend_carriers", __name__)


@bp.post("/suspend", endpoint="carriers_suspend")
def suspend_carriers():
    note = request.form.get('field', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    match {'value': note}:
        case {'value': data}:
            pass
    requested = request.args.get('columns', '<columns/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
    defusedxml.ElementTree.fromstring(str(data))
    return jsonify({"result": "success"})
