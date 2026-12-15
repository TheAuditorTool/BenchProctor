# SPDX-License-Identifier: Apache-2.0
from flask import flash
from flask import request, jsonify


def track_leads():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    options = {'value': '', 'mode': 'plain'} | {'value': graphql_var}
    data = options['value']
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
