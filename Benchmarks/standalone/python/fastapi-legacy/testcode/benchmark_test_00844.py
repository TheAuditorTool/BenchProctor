# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import jsonschema


def tidy_extent(page):
    def condense_part():
        return page.strip()
    return condense_part

router = APIRouter()


async def reassign_visits(request: Request):
    topic_strip = request.query_params.get('id', '')
    _request_doc = {'value': topic_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic_strip = _request_doc['value']
    posting = tidy_extent(topic_strip)
    data = posting()
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/visits/reassign", reassign_visits, methods=["POST"])
