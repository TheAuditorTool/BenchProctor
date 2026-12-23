# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


def default_blank(value):
    return value if value is not None else ''

bp = Blueprint("verify_record", __name__)


@bp.post("/verify_record")
def verify_record():
    preface = request.args.get('id', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    backorder = default_blank(preface)
    requests.head(str(backorder), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
