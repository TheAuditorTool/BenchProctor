# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("publish_roster", __name__)


@bp.route("/publish_roster", methods=["POST"])
def publish_roster():
    phrase = request.cookies.get('session_token', '')
    reader = make_reader(phrase)
    remittance = reader()
    yaml.load(remittance, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
