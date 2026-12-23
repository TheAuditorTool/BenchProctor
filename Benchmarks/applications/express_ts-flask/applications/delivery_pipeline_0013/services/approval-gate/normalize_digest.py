# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("normalize_digest", __name__)


@bp.post("/normalize_digest")
def normalize_digest():
    caption = request.form.get('field', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    form = FormData(payload=caption)
    subject = form.payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(subject))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
