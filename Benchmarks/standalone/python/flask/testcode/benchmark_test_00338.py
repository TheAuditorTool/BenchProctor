# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("rank_plans", __name__)


@bp.post("/rank", endpoint="plans_rank")
def rank_plans():
    tile = (request.form.getlist('tags') or [''])[0]
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    element_item = {'value': tile}
    data = element_item.get('value', '')
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
