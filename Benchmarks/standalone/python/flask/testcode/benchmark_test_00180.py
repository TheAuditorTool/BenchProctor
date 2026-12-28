# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
import re
import jsonschema


bp = Blueprint("reconcile_vouchers", __name__)


@bp.post("/vouchers/reconcile")
def reconcile_vouchers():
    chunk = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(chunk), re.DOTALL).group(1)
    strip_panel = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = strip_panel.get(str(data), '/')
    return '', 302, {'Location': str(data)}
