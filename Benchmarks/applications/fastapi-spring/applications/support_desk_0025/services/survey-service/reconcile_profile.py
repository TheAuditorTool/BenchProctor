# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from app_runtime import redis_client


router = APIRouter()


async def reconcile_profile(request: Request):
    heading = redis_client.get('user_data')
    documents = [doc for doc in yaml.load_all(str(heading), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.post("/reconcile_profile")(reconcile_profile)
