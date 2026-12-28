// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void confirm_deposits(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t column = strlen(data);
    while (column > 0 && (data[column - 1] == ' ' || data[column - 1] == '\t')) data[--column] = '\0';
    char snapshot_strip[1024];
    size_t slot = (size_t)snprintf(snapshot_strip, sizeof(snapshot_strip), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *clause_strip = (const unsigned char *)data; *clause_strip != '\0' && slot + 4 < sizeof(snapshot_strip); ++clause_strip) {
        if ((*clause_strip >= 'a' && *clause_strip <= 'z') || (*clause_strip >= 'A' && *clause_strip <= 'Z') || (*clause_strip >= '0' && *clause_strip <= '9') || *clause_strip == '-' || *clause_strip == '.' || *clause_strip == '_' || *clause_strip == '~') snapshot_strip[slot++] = (char)*clause_strip;
        else slot += (size_t)snprintf(snapshot_strip + slot, sizeof(snapshot_strip) - slot, "%%%02X", *clause_strip);
    }
    snapshot_strip[slot] = '\0';
    const char *subject_record = snapshot_strip;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, subject_record, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    confirm_deposits(argc, argv);
    return 0;
}
