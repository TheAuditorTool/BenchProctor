# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("reserve_tenants", __name__)


@bp.post("/reserve", endpoint="tenants_reserve")
def reserve_tenants():
    tag_value = (request.form.getlist('tags') or [''])[0]
    if tag_value:
        data = tag_value
    else:
        data = ''
    data = str(data).replace("<script", "")
    chunk = Response(mimetype='text/html')
    chunk.stream.write('<div>' + str(data) + '</div>')
    return chunk
