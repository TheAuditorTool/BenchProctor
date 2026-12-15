# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import render_template_string
from app_runtime import db


bp = Blueprint("prune_manifest", __name__)


def prune_manifest():
    phrase = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    return Response(render_template_string('<div>{{ value }}</div>', value=str(phrase)), mimetype='text/html')


bp.post("/prune_manifest")(prune_manifest)
