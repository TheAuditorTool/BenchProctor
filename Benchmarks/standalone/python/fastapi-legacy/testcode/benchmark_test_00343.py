# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


class GazetteRow:
    def __init__(self, title):
        self._raw = title
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/menus/submit", methods=["POST"])
async def submit_menus(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = GazetteRow(tag_value).value
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True, "expand": requested}
