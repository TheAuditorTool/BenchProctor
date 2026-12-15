# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("render_mapping", __name__)


@bp.route("/render_mapping", methods=["POST"])
def render_mapping():
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    options = {'value': '', 'mode': 'plain'} | {'value': passage}
    handshake = options['value']
    yaml.load(handshake, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
