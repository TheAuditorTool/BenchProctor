# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from pydantic import create_model


def show_prices():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = '%s' % str(tag_value)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
