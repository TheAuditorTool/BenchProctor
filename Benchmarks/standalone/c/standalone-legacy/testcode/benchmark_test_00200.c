// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void unlock_workorders(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = (argc > 3) ? argv[3] : "";
    char excerpt[1024];
    size_t entry_field = (size_t)snprintf(excerpt, sizeof(excerpt), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *remark = (const unsigned char *)_opt; *remark != '\0' && entry_field + 4 < sizeof(excerpt); ++remark) {
        if ((*remark >= 'a' && *remark <= 'z') || (*remark >= 'A' && *remark <= 'Z') || (*remark >= '0' && *remark <= '9') || *remark == '-' || *remark == '.' || *remark == '_' || *remark == '~') excerpt[entry_field++] = (char)*remark;
        else entry_field += (size_t)snprintf(excerpt + entry_field, sizeof(excerpt) - entry_field, "%%%02X", *remark);
    }
    excerpt[entry_field] = '\0';
    printf("showing mirror %s\n", excerpt);
    char summary_row[1024];
    size_t element_item = (size_t)snprintf(summary_row, sizeof(summary_row), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *slot_group = (const unsigned char *)data; *slot_group != '\0' && element_item + 4 < sizeof(summary_row); ++slot_group) {
        if ((*slot_group >= 'a' && *slot_group <= 'z') || (*slot_group >= 'A' && *slot_group <= 'Z') || (*slot_group >= '0' && *slot_group <= '9') || *slot_group == '-' || *slot_group == '.' || *slot_group == '_' || *slot_group == '~') summary_row[element_item++] = (char)*slot_group;
        else element_item += (size_t)snprintf(summary_row + element_item, sizeof(summary_row) - element_item, "%%%02X", *slot_group);
    }
    summary_row[element_item] = '\0';
    const char *strip_column = summary_row;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, strip_column);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    unlock_workorders(argc, argv);
    return 0;
}
