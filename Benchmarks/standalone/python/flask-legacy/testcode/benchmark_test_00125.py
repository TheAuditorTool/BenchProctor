# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from pydantic import create_model


def hold_subscriptions():
    strip = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = '%s' % (strip,)
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


def init_app(app):
    app.add_url_rule("/subscriptions/hold", view_func=hold_subscriptions, methods=["POST"])
