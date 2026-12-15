# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import jsonify


def reassign_visits(path_param):
    path_value = path_param
    data = str(path_value).replace('\x00', '')
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
