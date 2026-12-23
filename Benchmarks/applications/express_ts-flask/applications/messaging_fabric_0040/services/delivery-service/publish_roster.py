# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("publish_roster", __name__)


@bp.route("/publish_roster", methods=["POST"])
def publish_roster():
    preface = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    bulletin = ' '.join(str(preface).split())
    documents = [doc for doc in yaml.load_all(str(bulletin), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
