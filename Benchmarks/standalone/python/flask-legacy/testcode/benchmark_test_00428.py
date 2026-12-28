# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
import defusedxml.ElementTree
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("settle_programs", __name__)


@bp.post("/settle", endpoint="programs_settle")
def settle_programs():
    requested = request.args.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = str(multipart_value).replace('\x00', '')
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})
