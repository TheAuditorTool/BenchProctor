# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
import defusedxml.ElementTree
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("track_teams", __name__)


@bp.post("/teams/track")
def track_teams():
    cell = request.form.get('field', '')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    def tidy_card(cell_page):
        return cell_page.strip()
    data = tidy_card(cell)
    requested = request.args.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    for passage_extent, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success", "widgets": requested})
