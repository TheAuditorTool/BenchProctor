# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from lxml import etree
from marshmallow import Schema, fields


bp = Blueprint("reschedule_dispatches", __name__)


@bp.post("/dispatches/reschedule")
def reschedule_dispatches():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(field_value).encode(), _parser)
    return jsonify({"result": "success"})
