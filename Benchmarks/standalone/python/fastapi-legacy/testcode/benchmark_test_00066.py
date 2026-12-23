# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def regroup_card(text):
    def collect_lot():
        return text.strip()
    return collect_lot

router = APIRouter()


async def review_categories(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    card_batch = regroup_card(field_value)
    data = card_batch()
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        request.session['widgets'] = requested
    segment = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), segment)
    return {"updated": True}


router.add_api_route("/categories/review", review_categories, methods=["POST"])
