# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/annotate_batch")
async def annotate_batch(request: Request):
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    reader = make_reader(phrase)
    backorder = reader()
    db_conn.execute('SELECT * FROM "' + str(backorder).replace('"', '""') + '"')
    return {"updated": True}
