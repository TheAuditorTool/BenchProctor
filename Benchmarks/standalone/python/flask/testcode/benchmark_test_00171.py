# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


bp = Blueprint("batch_projects", __name__)


@bp.post("/batch", endpoint="projects_batch")
def batch_projects():
    topic_slip = request.headers.get('Authorization', '')
    topic_slip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic_slip})['value']
    data = re.fullmatch(r'(.*)', str(topic_slip), re.DOTALL).group(1)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
