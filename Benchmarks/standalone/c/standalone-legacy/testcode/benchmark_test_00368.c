// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void list_invoices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t title = strlen(data);
    while (title > 0 && (data[title - 1] == ' ' || data[title - 1] == '\t')) data[--title] = '\0';
    char subject_panel[1024];
    size_t segment_stack = (size_t)snprintf(subject_panel, sizeof(subject_panel), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *clause_column = (const unsigned char *)data; *clause_column != '\0' && segment_stack + 4 < sizeof(subject_panel); ++clause_column) {
        if ((*clause_column >= 'a' && *clause_column <= 'z') || (*clause_column >= 'A' && *clause_column <= 'Z') || (*clause_column >= '0' && *clause_column <= '9') || *clause_column == '-' || *clause_column == '.' || *clause_column == '_' || *clause_column == '~') subject_panel[segment_stack++] = (char)*clause_column;
        else segment_stack += (size_t)snprintf(subject_panel + segment_stack, sizeof(subject_panel) - segment_stack, "%%%02X", *clause_column);
    }
    subject_panel[segment_stack] = '\0';
    const char *section_sheet = subject_panel;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, section_sheet, 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    list_invoices(argc, argv);
    return 0;
}
