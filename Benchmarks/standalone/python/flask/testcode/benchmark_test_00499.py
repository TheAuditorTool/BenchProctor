# SPDX-License-Identifier: Apache-2.0
from flask import flash
from flask import request, jsonify
from pydantic import create_model


def publish_shipments():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    fields = {'value': tag_value}
    data = fields.get('value', '')
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200


def init_app(app):
    app.add_url_rule("/shipments/publish", view_func=publish_shipments, methods=["POST"])
