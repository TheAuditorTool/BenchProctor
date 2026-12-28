# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import re


def extend_clinics():
    user_id = request.args.get('id', '')
    data = '%s' % str(user_id)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})
