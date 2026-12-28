# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import defusedxml.ElementTree
from fastapi import Form
from pydantic import create_model


router = APIRouter()


async def archive_customers(request: Request, field: str = Form('')):
    outline = field
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    def present_part(page_column):
        return page_column.strip()
    data = present_part(outline)
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    for subject, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return {"updated": True, "widgets": requested}


router.add_api_route("/customers/archive", archive_customers, methods=["POST"])
