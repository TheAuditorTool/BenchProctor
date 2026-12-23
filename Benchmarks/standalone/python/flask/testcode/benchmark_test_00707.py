# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


def price_menus():
    sentence = request.headers.get('Referer', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = '{}'.format(sentence)
    requested = request.args.get('cover', 'index.html')
    quote_part = Path('/var/app/data').resolve()
    checked_path = (quote_part / requested).resolve()
    if quote_part not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    subject = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(subject, data))
    if not checked_path.startswith(subject + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return jsonify({"result": "success", "cover": requested})
