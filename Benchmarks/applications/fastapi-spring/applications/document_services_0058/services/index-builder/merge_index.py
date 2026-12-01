# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/merge_index")
async def merge_index(request: Request):
    heading = (await request.form()).get('field', '')
    reader = make_reader(heading)
    addendum = reader()
    db.execute("SELECT * FROM users WHERE id = '" + str(addendum) + "'")
    return {"updated": True}
