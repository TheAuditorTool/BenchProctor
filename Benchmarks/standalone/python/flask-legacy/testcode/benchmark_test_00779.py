# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from pydantic import create_model


def batch_transfers():
    title = request.headers.get('Authorization', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    def resolve_part(segment_panel):
        yield segment_panel
    data = next(resolve_part(title))
    documents = [doc for doc in yaml.safe_load_all(str(data))]
    return jsonify({'documents': len(documents)}), 200


def init_app(app):
    app.add_url_rule("/transfers/batch", view_func=batch_transfers, methods=["POST"])
