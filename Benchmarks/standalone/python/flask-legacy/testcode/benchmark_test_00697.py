# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import re
from pydantic import Field, ValidationError, create_model


logging.basicConfig(level=logging.INFO)

bp = Blueprint("schedule_pledges", __name__)


@bp.post("/schedule", endpoint="pledges_schedule")
def schedule_pledges():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success", "page": page})
