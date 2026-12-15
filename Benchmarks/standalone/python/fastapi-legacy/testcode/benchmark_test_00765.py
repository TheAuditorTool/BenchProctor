# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/channels/create", methods=["POST"])
async def create_channels(request: Request):
    user_id = request.query_params.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = '%s' % str(user_id)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
