# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("approve_contracts", __name__)


@bp.post("/approve", endpoint="contracts_approve")
def approve_contracts():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    for _event, element in etree.iterparse(io.BytesIO(str(multipart_value).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})
