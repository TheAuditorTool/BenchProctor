# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


def summarize_invoices():
    tile = request.get_data(as_text=True)
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    def lay_record(snapshot_card):
        yield snapshot_card
    data = next(lay_record(tile))
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return jsonify({"result": "success"})
