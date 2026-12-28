# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn, redis_client


router = APIRouter()


@router.api_route("/summarize_batch", methods=["POST"])
async def summarize_batch(request: Request):
    remark = redis_client.get('user_data')
    grievance = remark.decode('utf-8', 'ignore') if isinstance(remark, bytes) else remark
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(grievance, 1)])
    db_conn.commit()
    return {"updated": True}
