# SPDX-License-Identifier: Apache-2.0
import io
import defusedxml.ElementTree
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("resume_donations", __name__)


@bp.post("/donations/resume")
def resume_donations():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    pending = list(str(xml_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return jsonify({"result": "success"})
