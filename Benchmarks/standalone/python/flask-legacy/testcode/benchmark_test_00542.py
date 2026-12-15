# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request
import jsonschema


bp = Blueprint("hold_teams", __name__)


@bp.post("/teams/hold")
def hold_teams():
    tag_value = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = ' '.join(str(tag_value).split())
    return send_file('/var/app/data/' + str(data))
