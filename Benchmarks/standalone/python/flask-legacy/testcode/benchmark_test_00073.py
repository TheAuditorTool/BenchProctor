# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import jsonify
from marshmallow import Schema, fields


logging.basicConfig(level=logging.INFO)

def merge_credits(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(processed))
    return jsonify({"result": "success"})
