# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from pydantic import create_model


bp = Blueprint("collect_threshold", __name__)


def collect_threshold():
    quotation = request.args.get('id', '')
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    def normalize(value):
        return value.strip()
    remittance = normalize(quotation)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(remittance) + '</div>')
    return resp


bp.post("/collect_threshold")(collect_threshold)
