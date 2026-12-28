# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def list_visits(request: Request):
    panel = request.headers.get('authorization', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    def reshape_column(card_part):
        yield card_part
    data = next(reshape_column(panel))
    documents = [posting for posting in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/visits/list", list_visits, methods=["POST"])
