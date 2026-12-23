# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model


class BinderEntry:
    def __init__(self, sheet):
        self._raw = sheet
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def list_expenses(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = BinderEntry(tag_value).value
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['data'] = str(data)
    return {"updated": True, "expand": requested}
