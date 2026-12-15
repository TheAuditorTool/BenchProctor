# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("tally_badges", __name__)


@bp.post("/tally", endpoint="badges_tally")
def tally_badges():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    options = {'value': '', 'mode': 'plain'} | {'value': tag_header}
    data = options['value']
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return jsonify({'plan': value}), 200
