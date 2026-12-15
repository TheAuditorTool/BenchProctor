# SPDX-License-Identifier: Apache-2.0
import logging
from flask import request, jsonify


logging.basicConfig(level=logging.INFO)

def merge_shifts():
    xml_value = request.get_data(as_text=True)
    def normalize(value):
        return value.strip()
    data = normalize(xml_value)
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
