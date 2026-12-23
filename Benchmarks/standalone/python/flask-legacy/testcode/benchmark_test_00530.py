# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields
from app_runtime import db


def split_units():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = xml_value.decode('utf-8', 'ignore') if isinstance(xml_value, bytes) else xml_value
    requested = request.args.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    defusedxml.ElementTree.fromstring(str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/units/split", view_func=split_units, methods=["POST"])
