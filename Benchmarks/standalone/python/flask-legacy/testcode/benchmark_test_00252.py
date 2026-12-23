# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class GazetteRecord:
    def __init__(self, card):
        self._raw = card
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("rank_shifts", __name__)


@bp.post("/shifts/rank")
def rank_shifts():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = GazetteRecord(json_value).value
    requested = request.args.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return jsonify({'text': text}), 200
