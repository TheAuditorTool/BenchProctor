# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def archive_drivers(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = field_value if field_value else 'default'
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)


router.add_api_route("/drivers/archive", archive_drivers, methods=["POST"])
