# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import jsonify


def batch_estimates(path_param):
    panel = path_param
    title_card = str(panel).split(',')
    data = ' '.join(title_card)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
