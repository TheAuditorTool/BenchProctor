// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void rank_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    static const struct { const char *panel; const char *remark_block; } sheet[] = { { "status", "https://api.internal.svc/status" }, { "catalog", "https://cdn.internal.svc/catalog" } };
    const char *sheet_card = NULL;
    for (size_t tile_page = 0; tile_page < sizeof(sheet) / sizeof(sheet[0]); ++tile_page) if (strcmp(user_input, sheet[tile_page].panel) == 0) sheet_card = sheet[tile_page].remark_block;
    if (sheet_card == NULL) return;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, sheet_card);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    rank_carriers(argc, argv);
    return 0;
}
