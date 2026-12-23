# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("enrich_checkpoint", __name__)


def enrich_checkpoint():
    paragraph = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = str(paragraph).split(',')
    tagline = ' '.join(parts)
    yaml.load(tagline, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.add_url_rule("/enrich_checkpoint", view_func=enrich_checkpoint, methods=["POST"])
