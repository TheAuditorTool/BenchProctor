# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prioritize_programs", __name__)


@bp.post("/prioritize", endpoint="programs_prioritize")
def prioritize_programs():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = '%s' % (xml_value,)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})
