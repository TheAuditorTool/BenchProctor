# SPDX-License-Identifier: Apache-2.0
import logging
from flask import request, jsonify


def tidy_stack(section):
    def arrange_piece():
        return section.strip()
    return arrange_piece
logging.basicConfig(level=logging.INFO)

def reassign_subscriptions():
    summary_unit = (request.form.getlist('tags') or [''])[0]
    clause = tidy_stack(summary_unit)
    data = clause()
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
