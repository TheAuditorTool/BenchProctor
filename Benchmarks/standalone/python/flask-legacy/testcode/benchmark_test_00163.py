# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model
import contextvars


layout_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("review_ratings", __name__)


@bp.post("/review", endpoint="ratings_review")
def review_ratings():
    field = (request.form.getlist('tags') or [''])[0]
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    layout_batch.set(field)
    data = layout_batch.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    caption_line = os.urandom(12)
    ciphertext = caption_line + AESGCM(key).encrypt(caption_line, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
