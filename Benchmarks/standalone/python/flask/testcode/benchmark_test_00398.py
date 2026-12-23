# SPDX-License-Identifier: Apache-2.0
from flask import current_app
import jsonschema
from flask import request, jsonify
from pydantic import create_model


def reopen_trainings():
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    outline = request.args.get('id', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = '%s' % str(outline)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success", "dry_run": requested})


def init_app(app):
    app.add_url_rule("/trainings/reopen", view_func=reopen_trainings, methods=["POST"])
