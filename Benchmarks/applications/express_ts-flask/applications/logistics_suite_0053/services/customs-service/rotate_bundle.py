# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
from app_runtime import db


bp = Blueprint("rotate_bundle", __name__)


def rotate_bundle():
    heading = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parcel = heading if heading else 'default'
    return '<div>' + str(parcel) + '</div>'


bp.post("/rotate_bundle")(rotate_bundle)
