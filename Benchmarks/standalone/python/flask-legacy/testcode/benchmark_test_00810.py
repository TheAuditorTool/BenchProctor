# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from pydantic import create_model


def adapt_unit(subject):
    def extend_record():
        return subject.strip()
    return extend_record

def submit_forecasts():
    caption_line = request.headers.get('X-Custom-Header', '')
    caption_line = create_model('_RequestModel', value=(str | None, None))(value=caption_line).value
    title = adapt_unit(caption_line)
    data = title()
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


def init_app(app):
    app.add_url_rule("/forecasts/submit", view_func=submit_forecasts, methods=["POST"])
