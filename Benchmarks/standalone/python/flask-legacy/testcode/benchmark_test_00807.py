# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class RegisterPiece:
    def __init__(self, tile):
        self._raw = tile
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("restore_tasks", __name__)


@bp.post("/tasks/restore")
def restore_tasks():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = RegisterPiece(json_value).value
    requested = request.args.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200
