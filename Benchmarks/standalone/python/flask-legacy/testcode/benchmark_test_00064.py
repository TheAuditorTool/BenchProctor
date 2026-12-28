# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
import defusedxml.sax
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


bp = Blueprint("merge_milestones", __name__)


@bp.post("/merge", endpoint="milestones_merge")
def merge_milestones():
    requested = request.args.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = ','.join(map(str.strip, str(raw_body).split(',')))
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
