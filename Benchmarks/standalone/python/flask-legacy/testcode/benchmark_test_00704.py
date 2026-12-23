# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
from marshmallow import Schema, fields


def close_milestones():
    sentence = request.authorization.username if request.authorization else ''
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data, tile_panel, passage = str(sentence).partition('\x00')
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
