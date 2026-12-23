# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify


def prepare_row(clause):
    def tidy_block():
        return clause.strip()
    return tidy_block
logging.basicConfig(level=logging.INFO)

bp = Blueprint("review_installments", __name__)


@bp.post("/review", endpoint="installments_review")
def review_installments():
    detail_line = (request.form.getlist('tags') or [''])[0]
    section = prepare_row(detail_line)
    data = section()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
