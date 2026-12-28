# SPDX-License-Identifier: Apache-2.0
import io
import defusedxml.ElementTree
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("list_benefits", __name__)


@bp.post("/benefits/list")
def list_benefits():
    page = request.form.get('field', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    def settle_strip(note_batch):
        return note_batch.strip()
    data = settle_strip(page)
    requested = request.args.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    for cell, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return jsonify({"result": "success", "widgets": requested})
