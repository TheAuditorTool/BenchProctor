# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def publish_prices():
    excerpt = request.cookies.get('session_token', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = str(excerpt).replace('\x00', '')
    requested = request.args.get('dry_run', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "dry_run": requested})


def init_app(app):
    app.add_url_rule("/prices/publish", view_func=publish_prices, methods=["POST"])
