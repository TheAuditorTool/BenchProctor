# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
import jsonschema


async def track_bookings(request: Request):
    listing = request.query_params.get('id', '')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    def recast_leaf(phrase_batch):
        return phrase_batch.strip()
    data = recast_leaf(listing)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
