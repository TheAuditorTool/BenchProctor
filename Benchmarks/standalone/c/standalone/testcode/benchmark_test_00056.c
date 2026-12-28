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

void rate_ratings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t posting = 0, strip_slip = 0;
    for (const char *quote = user_input; ; ) {
        const char *detail = strchr(quote, ',');
        size_t sample = detail != NULL ? (size_t)(detail - quote) : strlen(quote);
        while (sample > 0 && isspace((unsigned char)*quote)) { ++quote; --sample; }
        while (sample > 0 && isspace((unsigned char)quote[sample - 1])) --sample;
        if (strip_slip++ > 0 && posting < sizeof(data) - 1) data[posting++] = ',';
        if (sample > sizeof(data) - 1 - posting) sample = sizeof(data) - 1 - posting;
        memcpy(data + posting, quote, sample);
        posting += sample;
        data[posting] = '\0';
        if (detail == NULL) break;
        quote = detail + 1;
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
    rate_ratings(argc, argv);
    return 0;
}
