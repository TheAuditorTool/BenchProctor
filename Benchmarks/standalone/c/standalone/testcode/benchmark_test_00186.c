// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

struct c_record { const char *name; const char *email; };

void summarize_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t caption = 0, quote_item = 0;
    for (const char *detail = user_input; ; ) {
        const char *chunk = strchr(detail, ',');
        size_t quote = chunk != NULL ? (size_t)(chunk - detail) : strlen(detail);
        while (quote > 0 && isspace((unsigned char)*detail)) { ++detail; --quote; }
        while (quote > 0 && isspace((unsigned char)detail[quote - 1])) --quote;
        if (quote_item++ > 0 && caption < sizeof(data) - 1) data[caption++] = ',';
        if (quote > sizeof(data) - 1 - caption) quote = sizeof(data) - 1 - caption;
        memcpy(data + caption, detail, quote);
        caption += quote;
        data[caption] = '\0';
        if (chunk == NULL) break;
        detail = chunk + 1;
    }
    char _copy[256];
    snprintf(_copy, sizeof(_copy), "%s", data);
    struct c_record _rec = { NULL, NULL };
    char *_save = NULL;
    for (char *_kv = strtok_r(_copy, ";", &_save); _kv != NULL; _kv = strtok_r(NULL, ";", &_save)) {
        if (strncmp(_kv, "name=", 5) == 0) _rec.name = _kv + 5;
        else if (strncmp(_kv, "email=", 6) == 0) _rec.email = _kv + 6;
    }
    if (_rec.name != NULL) printf("contact %s\n", _rec.name);
    if (_rec.email != NULL) puts(_rec.email);
}

int main(int argc, char **argv)
{
    summarize_memberships(argc, argv);
    return 0;
}
