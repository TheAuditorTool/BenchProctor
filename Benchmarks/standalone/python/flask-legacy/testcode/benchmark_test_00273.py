# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


def pause_visits():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = '%s' % (header_value,)
    base = Path('/var/app/data').resolve()
    candidate = (base / data).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = str(candidate)
    Path(checked_path).write_text('data')
    return jsonify({"result": "success"})
