# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import request, jsonify
from pydantic import create_model


def show_accounts():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = '{}'.format(user_id)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200
