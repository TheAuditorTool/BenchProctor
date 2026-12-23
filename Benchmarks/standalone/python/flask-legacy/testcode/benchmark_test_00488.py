# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


class BulletinCard:
    def __init__(self, paragraph):
        self._raw = paragraph
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("hold_trainings", __name__)


@bp.post("/trainings/hold")
def hold_trainings():
    slot_page = request.authorization.username if request.authorization else ''
    _request_doc = {'value': slot_page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot_page = _request_doc['value']
    data = BulletinCard(slot_page).value
    documents = [doc for doc in yaml.safe_load_all(str(data))]
    return jsonify({'documents': len(documents)}), 200
