# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


def unfold_lot(raw):
    def assemble_line():
        return raw.strip()
    return assemble_line

router = APIRouter()


@router.api_route("/listings/archive", methods=["POST"])
async def archive_listings(request: Request):
    caption = (await request.body()).decode('utf-8')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    remark_lot = unfold_lot(caption)
    data = remark_lot()
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
