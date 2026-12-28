# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import request, jsonify


def detail_tickets():
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    field = request.form.get('multipart_field', '')
    data = '%s' % (field,)
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success", "base": requested})
