# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model


class PamphletExtent:
    def __init__(self, listing):
        self._raw = listing
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def archive_carts(request: Request):
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    snapshot_unit = request.headers.get('x-custom-header', '')
    snapshot_unit = create_model('_RequestModel', value=(str | None, None))(value=snapshot_unit).value
    data = PamphletExtent(snapshot_unit).value
    request.app.state.active_tenant = str(data)
    return {"updated": True, "expand": requested}
