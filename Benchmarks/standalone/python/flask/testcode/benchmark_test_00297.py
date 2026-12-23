# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
from pydantic import create_model
import contextvars


blueprint_block: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("create_credits", __name__)


@bp.post("/credits/create")
def create_credits():
    tile = request.form.get('field', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    blueprint_block.set(tile)
    data = blueprint_block.get()
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
