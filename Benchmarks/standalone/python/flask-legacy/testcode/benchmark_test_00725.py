# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("restore_bids", __name__)


@bp.post("/bids/restore")
def restore_bids():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    pending = list(str(field_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return jsonify({'root': doc.getroot().tag}), 200
