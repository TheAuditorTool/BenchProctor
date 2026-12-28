// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>

void notify_contacts(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = (argc > 3) ? argv[3] : "";
    char remark[1024];
    size_t draft_stack = (size_t)snprintf(remark, sizeof(remark), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *row = (const unsigned char *)_opt; *row != '\0' && draft_stack + 4 < sizeof(remark); ++row) {
        if ((*row >= 'a' && *row <= 'z') || (*row >= 'A' && *row <= 'Z') || (*row >= '0' && *row <= '9') || *row == '-' || *row == '.' || *row == '_' || *row == '~') remark[draft_stack++] = (char)*row;
        else draft_stack += (size_t)snprintf(remark + draft_stack, sizeof(remark) - draft_stack, "%%%02X", *row);
    }
    remark[draft_stack] = '\0';
    printf("showing mirror %s\n", remark);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, data);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    notify_contacts(argc, argv);
    return 0;
}
