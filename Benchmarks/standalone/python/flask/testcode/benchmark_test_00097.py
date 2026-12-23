# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("close_warehouses", __name__)


@bp.post("/warehouses/close")
def close_warehouses():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    portion = list(str(raw_body).split(','))
    sample_batch = []
    while portion:
        sample_batch.append(portion.pop(0).strip())
    data = ','.join(sample_batch)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})
