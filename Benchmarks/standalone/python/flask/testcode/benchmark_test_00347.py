# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
import ssl
from flask import request, jsonify
from flask import session


def resume_accounts():
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
        session['currency'] = requested
    tag_value = (request.form.getlist('tags') or [''])[0]
    def arrange_item(notice):
        return notice.strip()
    data = arrange_item(tag_value)
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
