# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
import defusedxml.ElementTree
from fastapi import Form
from pydantic import create_model


router = APIRouter()


@router.api_route("/forecasts/reschedule", methods=["POST"])
async def reschedule_forecasts(request: Request, field: str = Form('')):
    outline = field
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    def unfold_group(extent_batch):
        return extent_batch.strip()
    data = unfold_group(outline)
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    for summary_extent, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True, "widgets": requested}
