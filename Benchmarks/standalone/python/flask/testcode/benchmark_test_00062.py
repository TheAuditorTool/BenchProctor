# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model
from pathlib import Path


def reassign_parcels():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = options['value']
    Path('/var/app/data/' + str(data)).write_text('data')
    return jsonify({"result": "success"})
