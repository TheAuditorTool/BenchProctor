# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
import defusedxml.sax
from flask import Blueprint, request, jsonify
from flask import session
import defusedxml.ElementTree
from marshmallow import Schema, fields


def tidy_record(entry):
    def restate_block():
        return entry.strip()
    return restate_block

bp = Blueprint("pause_carts", __name__)


@bp.post("/pause", endpoint="carts_pause")
def pause_carts():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    draft_unit = tidy_record(xml_value)
    data = draft_unit()
    requested = request.args.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    session['widgets'] = requested
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
