# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model


async def pause_portfolios(request: Request):
    piece = (request.headers.getlist('x-tag') or [''])[0]
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    collect_block = lambda detail_leaf: detail_leaf.strip()
    data = collect_block(piece)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
