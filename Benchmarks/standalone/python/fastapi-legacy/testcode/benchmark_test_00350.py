# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import io
from pydantic import create_model


router = APIRouter()


async def list_inspections(request: Request):
    listing = request.headers.get('user-agent', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    detail_slip = io.StringIO()
    detail_slip.write(str(listing))
    data = detail_slip.getvalue()
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/inspections/list", list_inspections, methods=["POST"])
