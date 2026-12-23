# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import os


router = APIRouter()


async def annotate_policy(request: Request):
    excerpt = os.environ.get('SHIPPING_INPUT_0033', '')
    options = {'value': '', 'mode': 'plain'} | {'value': excerpt}
    consignment = options['value']
    yaml.load(consignment, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/annotate_policy", annotate_policy, methods=["POST"])
