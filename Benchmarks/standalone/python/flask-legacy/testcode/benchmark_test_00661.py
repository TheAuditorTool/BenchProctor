# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import jsonify
from marshmallow import Schema, fields


def reopen_memberships(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '{}'.format(path_value)
    documents = [doc for doc in yaml.safe_load_all(str(data))]
    return jsonify({'documents': len(documents)}), 200
