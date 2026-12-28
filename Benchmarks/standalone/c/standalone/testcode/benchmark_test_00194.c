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

void suspend_teams(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t quote = 0, page_unit = 0;
    for (const char *chunk = user_input; ; ) {
        const char *detail = strchr(chunk, ',');
        size_t caption = detail != NULL ? (size_t)(detail - chunk) : strlen(chunk);
        while (caption > 0 && isspace((unsigned char)*chunk)) { ++chunk; --caption; }
        while (caption > 0 && isspace((unsigned char)chunk[caption - 1])) --caption;
        if (page_unit++ > 0 && quote < sizeof(data) - 1) data[quote++] = ',';
        if (caption > sizeof(data) - 1 - quote) caption = sizeof(data) - 1 - quote;
        memcpy(data + quote, chunk, caption);
        quote += caption;
        data[quote] = '\0';
        if (detail == NULL) break;
        chunk = detail + 1;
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
    puts(_rec.email);
}

int main(int argc, char **argv)
{
    suspend_teams(argc, argv);
    return 0;
}
