# SPDX-License-Identifier: Apache-2.0
from fastapi import Request


async def tally_locations(request: Request):
    listing = (await request.body()).decode('utf-8')
    data, segment_lot, notice = str(listing).partition('\x00')
    requested = request.query_params.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session.update({'data': str(data)})
    return {"updated": True, "verbose": requested}
