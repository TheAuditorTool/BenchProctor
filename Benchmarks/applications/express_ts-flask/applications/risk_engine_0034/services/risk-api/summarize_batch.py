# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("summarize_batch", __name__)


@bp.post("/summarize_batch")
def summarize_batch():
    paragraph = (request.form.getlist('tags') or [''])[0]
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    reader = make_reader(paragraph)
    verdict = reader()
    documents = [doc for doc in yaml.safe_load_all(str(verdict))]
    return jsonify({'documents': len(documents)}), 200
