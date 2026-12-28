# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from types import SimpleNamespace
from pydantic import create_model


bp = Blueprint("summarize_syndication", __name__)


def summarize_syndication():
    preface = (request.get_json(silent=True) or {}).get('payload', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    ns = SimpleNamespace(payload=preface)
    byline = getattr(ns, 'payload')
    requests.get(str(byline), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/summarize_syndication")(summarize_syndication)
