# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify


logging.basicConfig(level=logging.INFO)

bp = Blueprint("list_credits", __name__)


@bp.post("/credits/list")
def list_credits():
    notice = (request.form.getlist('tags') or [''])[0]
    logging.info('User action: ' + str(notice))
    return jsonify({"result": "success"})
