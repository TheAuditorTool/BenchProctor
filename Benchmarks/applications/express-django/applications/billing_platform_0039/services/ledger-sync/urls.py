from django.http import JsonResponse
from django.urls import include, path
import ledger_post
import fetch_profile
import validate_schedule
import annotate_statement
import archive_index
import verify_index
import verify_threshold
import compact_roster


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("health", health),
    path("", include([path("post_ledger_entry", ledger_post.post_ledger_entry)])),
    path("", include([path("fetch_profile", fetch_profile.fetch_profile)])),
    path("", include([path("validate_schedule", validate_schedule.validate_schedule)])),
    path("", include([path("annotate_statement", annotate_statement.annotate_statement)])),
    path("", include([path("archive_index", archive_index.archive_index)])),
    path("", include([path("verify_index/<path:path_param>", verify_index.verify_index)])),
    path("", include([path("verify_threshold", verify_threshold.verify_threshold)])),
    path("", include([path("compact_roster", compact_roster.compact_roster)])),
]
