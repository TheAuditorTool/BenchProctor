# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import re
from pydantic import create_model


def confirm_vouchers():
    outline = (request.form.getlist('tags') or [''])[0]
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = '%s' % (outline,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success"})
