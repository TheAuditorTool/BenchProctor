# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
import re
import jsonschema


bp = Blueprint("track_portfolios", __name__)


@bp.post("/track", endpoint="portfolios_track")
def track_portfolios():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(multipart_value), re.DOTALL).group(1)
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
