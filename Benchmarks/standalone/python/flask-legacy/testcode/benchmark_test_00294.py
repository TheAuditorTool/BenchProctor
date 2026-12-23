# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jsonschema


def price_reviews():
    fragment = request.args.get('id', '')
    paragraph_block = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(paragraph_block)
    fragment = paragraph_block['value']
    data = ' '.join(str(fragment).split())
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/reviews/price", view_func=price_reviews, methods=["POST"])
