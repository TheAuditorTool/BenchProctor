# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


def recast_line(caption):
    def present_tile():
        return caption.strip()
    return present_tile

router = APIRouter()


@router.api_route("/milestones/reserve", methods=["POST"])
async def reserve_milestones(request: Request):
    notice_unit = request.query_params.get('id', '')
    _request_doc = {'value': notice_unit}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice_unit = _request_doc['value']
    section = recast_line(notice_unit)
    data = section()
    posting = yaml.safe_load(data)
    return JSONResponse({'parsed': str(posting)}, status_code=200)
