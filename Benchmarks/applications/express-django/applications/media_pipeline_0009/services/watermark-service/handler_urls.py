from django.urls import path
from watermark_apply import apply_watermark
from compact_window import compact_window
from format_stream import format_stream
from resolve_header import resolve_header
from build_summary import build_summary
from render_rendition import render_rendition
from audit_threshold import audit_threshold
from build_rendition import build_rendition

urlpatterns = [
    path(route="apply_watermark", view=apply_watermark, name="apply_watermark"),
    path(route="compact_window", view=compact_window, name="compact_window"),
    path(route="format_stream", view=format_stream, name="format_stream"),
    path(route="resolve_header", view=resolve_header, name="resolve_header"),
    path(route="build_summary", view=build_summary, name="build_summary"),
    path(route="render_rendition", view=render_rendition, name="render_rendition"),
    path(route="audit_threshold", view=audit_threshold, name="audit_threshold"),
    path(route="build_rendition", view=build_rendition, name="build_rendition"),
]
