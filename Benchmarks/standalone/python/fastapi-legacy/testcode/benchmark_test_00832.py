# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


class DossierSheet:
    def __init__(self, note):
        self._raw = note
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/appointments/assign", methods=["POST"])
async def assign_appointments(request: Request):
    requested = request.query_params.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    cell_stack = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': cell_stack}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell_stack = _request_doc['value']
    data = DossierSheet(cell_stack).value
    exec(str(data))
    return {"updated": True, "archived": requested}
