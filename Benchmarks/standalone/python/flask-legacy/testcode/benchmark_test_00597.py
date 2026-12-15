# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prioritize_stores", __name__)


@bp.post("/prioritize", endpoint="stores_prioritize")
def prioritize_stores():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    data = '%s' % (field_value,)
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return jsonify({'root': doc.getroot().tag}), 200
