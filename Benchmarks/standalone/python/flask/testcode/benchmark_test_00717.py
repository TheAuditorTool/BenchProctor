# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("archive_rentals", __name__)


@bp.post("/archive", endpoint="rentals_archive")
def archive_rentals():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '%s' % (raw_body,)
    requested = request.args.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})
