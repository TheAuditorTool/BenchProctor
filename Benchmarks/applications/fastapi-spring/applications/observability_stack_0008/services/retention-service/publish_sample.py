# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/publish_sample", methods=["POST"])
async def publish_sample(request: Request):
    preface = request.query_params.get('id', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    gauge = '%s' % (preface,)
    db_conn.executemany('UPDATE "' + str(gauge).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}
