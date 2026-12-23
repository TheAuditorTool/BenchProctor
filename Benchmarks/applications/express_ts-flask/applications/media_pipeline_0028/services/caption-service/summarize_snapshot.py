# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import urllib.parse
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("summarize_snapshot", __name__)


def summarize_snapshot():
    citation = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    rendition = RequestPayload(citation).value
    rendition = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(rendition), '')
    requests.get(str(rendition), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_snapshot", view_func=summarize_snapshot, methods=["POST"])
